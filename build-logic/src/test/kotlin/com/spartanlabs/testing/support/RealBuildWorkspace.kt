package com.spartanlabs.testing.support

import org.gradle.testkit.runner.BuildResult
import org.gradle.testkit.runner.GradleRunner
import org.slf4j.LoggerFactory
import java.io.File
import java.util.Properties

/**
 * A copy of the real build under the TestKit root, in which the integration, e2e and nonfunctional sets run their
 * nested Gradle builds.
 *
 * The copy holds exactly `settings.gradle.kts`, `build.gradle.kts`, `gradle.properties`, `gradle/libs.versions.toml`,
 * `.gitattributes`, `build-logic/settings.gradle.kts`, `build-logic/build.gradle.kts` and the whole trees
 * `build-logic/src/main`, `graphics-*` and `kotlin-js-store`, so it runs the same settings, catalog, root hoist and
 * convention scripts a consumer includes. Build output ([isBuildOutput]) is never source: it survives syncs and
 * restores, so the compiled `build-logic` is reused across test classes.
 *
 * Every nested run names its tasks and carries the common arguments (no build cache, plain console, in-process Kotlin
 * compilation, no file-system watching, a two-minute daemon idle timeout, and no configuration cache unless the caller
 * passes a configuration-cache flag). Files change only inside [mutating], which restores the tree on every exit; a
 * failed restore taints the workspace and every later run throws.
 *
 * Not thread-safe: the heavy test tasks run one fork and JUnit runs the classes sequentially.
 *
 * @property dir the copy of the real build.
 * @property gradleVersion the Gradle version of the nested runs; `null` is the Gradle that runs the tests.
 */
internal class RealBuildWorkspace private constructor(
    val dir: File,
    val gradleVersion: String?,
    private val environment: Environment,
) {
    private data class Environment(
        val repoRoot: File,
        val testKitRoot: File,
        val sharedGradleHome: Boolean,
        val realGradleUserHome: File,
    )

    private class TreeSnapshot(val files: Map<String, ByteArray>, val dirs: Set<String>) {
        /** Rewrites changed and deleted files, then deletes the non-output files and directories the snapshot lacks. */
        fun restoreTo(root: File): Result<RestoreReport> = runCatching {
            root.mkdirs()
            val present = walk(root) { !isBuildOutput(it) }
            var deleted = 0
            present.files.filterNot(files::containsKey).forEach { relativePath ->
                deleteTree(File(root, relativePath))
                deleted++
            }
            present.dirs.filterNot(dirs::contains).sortedByDescending { it.length }.forEach { relativePath ->
                val directory = File(root, relativePath)
                if (directory.exists()) {
                    deleteTree(directory)
                    deleted++
                }
            }
            dirs.forEach { File(root, it).mkdirs() }
            var rewritten = 0
            files.forEach { (relativePath, bytes) ->
                val file = File(root, relativePath)
                if (!file.isFile || !file.readBytes().contentEquals(bytes)) {
                    file.parentFile.mkdirs()
                    file.writeBytes(bytes)
                    rewritten++
                }
            }
            RestoreReport(rewritten, deleted)
        }

        companion object {
            /**
             * Every file and directory below [root] whose relative path satisfies [include]; a directory that fails it
             * is not entered.
             */
            fun capture(root: File, include: (String) -> Boolean): TreeSnapshot {
                val tree = walk(root, include)
                return TreeSnapshot(tree.files.associateWith { File(root, it).readBytes() }, tree.dirs.toSet())
            }
        }
    }

    private data class RestoreReport(val rewritten: Int, val deleted: Int)

    private class Tree(val files: List<String>, val dirs: List<String>)

    private var mutationActive = false
    private var tainted = false

    // ===== Nested runs =====

    /**
     * Runs a nested build in [dir] that must succeed.
     *
     * @throws org.gradle.testkit.runner.UnexpectedBuildFailure if the build fails.
     * @throws IllegalArgumentException on a forbidden task name (`check`, `build`, `allTests` or a `js` test task)
     *   without `--dry-run` or `-m`.
     * @throws IllegalStateException if the workspace is tainted.
     */
    fun build(vararg args: String): BuildResult = buildIn(dir, *args)

    /**
     * Runs a nested build in [dir] that must fail.
     *
     * @throws org.gradle.testkit.runner.UnexpectedBuildSuccess if the build succeeds; otherwise as [build].
     */
    fun buildAndFail(vararg args: String): BuildResult = buildAndFailIn(dir, *args)

    /** As [build], in [projectDir] (the consumer of the composite-consumer test), on this workspace's Gradle. */
    fun buildIn(projectDir: File, vararg args: String): BuildResult =
        run(projectDir, args.toList(), expectFailure = false)

    /** As [buildAndFail], in [projectDir], on this workspace's Gradle. */
    fun buildAndFailIn(projectDir: File, vararg args: String): BuildResult =
        run(projectDir, args.toList(), expectFailure = true)

    private fun run(projectDir: File, args: List<String>, expectFailure: Boolean): BuildResult {
        checkNotTainted()
        requireNamedTasks(args)
        val arguments = commonArguments(args) + args
        log.info(
            "nested.run.started dir={} gradleVersion={} args={} sharedHome={}",
            projectDir, gradleVersion ?: WRAPPER, args, environment.sharedGradleHome,
        )
        val started = System.nanoTime()
        val runner = GradleRunner.create().withProjectDir(projectDir).withArguments(arguments)
            .let { runner -> gradleVersion?.let(runner::withGradleVersion) ?: runner }
        val outcome = runCatching { if (expectFailure) runner.buildAndFail() else runner.build() }
        log.info(
            "nested.run.finished args={} outcome={} millis={}",
            args, outcomeName(outcome, expectFailure), (System.nanoTime() - started) / 1_000_000,
        )
        return outcome.getOrThrow()
    }

    private fun outcomeName(outcome: Result<BuildResult>, expectFailure: Boolean): String = when {
        outcome.isFailure -> "unexpected"
        expectFailure -> "failed-as-expected"
        else -> "success"
    }

    private fun commonArguments(args: List<String>): List<String> = buildList {
        addAll(COMMON_ARGUMENTS)
        if (args.none { it == "--configuration-cache" || it == "--no-configuration-cache" }) add(
            "--no-configuration-cache",
        )
        if (environment.sharedGradleHome) addAll(listOf("-g", environment.realGradleUserHome.absolutePath))
    }

    // Nested runs name their tasks: `check` and its kin would run the js test task and download Node.js.
    private fun requireNamedTasks(args: List<String>) {
        if ("--dry-run" in args || "-m" in args) return
        val forbidden = args.filterNot { it.startsWith("-") }.filter { it.substringAfterLast(':') in FORBIDDEN_TASKS }
        require(forbidden.isEmpty()) {
            "nested runs name their tasks; $forbidden would run tests or Node.js (only with --dry-run or -m)"
        }
    }

    // ===== Mutation =====

    /**
     * Snapshots every non-build-output file and directory, runs [block], and restores the tree in `finally`: changed
     * and deleted files are rewritten, files and directories that did not exist at the snapshot are deleted.
     *
     * @throws IllegalStateException when nested, when the workspace is tainted, or when the restore itself fails (the
     *   exception thrown by [block], if any, is added as suppressed; the workspace is then tainted).
     */
    fun <T> mutating(block: RealBuildWorkspace.() -> T): T {
        checkNotTainted()
        check(!mutationActive) { "mutating { } does not nest" }
        val snapshot = TreeSnapshot.capture(dir) { !isBuildOutput(it) }
        log.debug("mutation.begun files={} dirs={}", snapshot.files.size, snapshot.dirs.size)
        mutationActive = true
        var inFlight: Throwable? = null
        try {
            return block()
        } catch (thrown: Throwable) {
            inFlight = thrown // recorded only to attach to a restore failure; always rethrown
            throw thrown
        } finally {
            mutationActive = false
            restore(snapshot, inFlight)
        }
    }

    private fun restore(snapshot: TreeSnapshot, inFlight: Throwable?) {
        snapshot.restoreTo(dir)
            .onSuccess { report ->
                logRestored(report)
                log.debug("mutation.ended files={} dirs={}", snapshot.files.size, snapshot.dirs.size)
            }
            .onFailure { cause ->
                tainted = true
                log.warn("workspace.restore.failed dir={} cause={}", dir, cause.toString())
                throw IllegalStateException(
                    "workspace $dir could not be restored: ${cause.message}; delete it and re-run",
                    cause,
                ).apply { inFlight?.let(::addSuppressed) }
            }
    }

    /**
     * Writes [text] to [relativePath] (`/`-separated), creating parents; the bytes are as given, with no newline
     * translation.
     */
    fun write(relativePath: String, text: String) {
        requireMutation()
        File(dir, relativePath).apply { parentFile.mkdirs() }.writeText(text)
    }

    /** Appends [text] to [relativePath]. */
    fun append(relativePath: String, text: String) {
        requireMutation()
        File(dir, relativePath).appendText(text)
    }

    /** Deletes a file or directory tree; an absent path is a no-op. */
    fun delete(relativePath: String) {
        requireMutation()
        deleteTree(File(dir, relativePath))
    }

    /**
     * Replaces the text of [relativePath] with [transform] of it.
     *
     * @throws IllegalStateException when the transform leaves the text unchanged.
     */
    fun edit(relativePath: String, transform: (String) -> String) {
        requireMutation()
        val file = File(dir, relativePath)
        val before = file.readText()
        val after = transform(before)
        check(after != before) { "the edit of $relativePath changed nothing" }
        file.writeText(after)
    }

    /** Appends a newline and the probe resource [probeName] (see [probe]) to the build script [relativeScript]. */
    fun appendProbe(relativeScript: String, probeName: String) = append(relativeScript, "\n" + probe(probeName))

    /**
     * Deletes build output only (for example `graphics-desktop/build/test-results`); allowed outside [mutating].
     *
     * @throws IllegalStateException when the path is not build output.
     */
    fun deleteOutput(relativePath: String) {
        check(isBuildOutput(relativePath)) { "$relativePath is not build output" }
        deleteTree(File(dir, relativePath))
    }

    private fun requireMutation() = check(mutationActive) { "files of the workspace change only inside mutating { }" }

    private fun checkNotTainted() = check(!tainted) {
        "workspace $dir is tainted by a failed restore; delete it and re-run"
    }

    // ===== Reads =====

    /** The text of [relativePath] in the copy. */
    fun read(relativePath: String): String = File(dir, relativePath).readText()

    /** Whether [relativePath] exists in the copy. */
    fun exists(relativePath: String): Boolean = File(dir, relativePath).exists()

    /** The property [name] of the copy's `gradle.properties`; the failure names the key. */
    fun gradleProperty(name: String): Result<String> = runCatching {
        val properties = Properties().apply { File(dir, "gradle.properties").inputStream().use(::load) }
        properties.getProperty(name) ?: error("$name is not set in the gradle.properties of $dir")
    }

    /** The version `alias = "x"` in the `[versions]` table of the copy's catalog; the failure names the alias. */
    fun catalogVersion(alias: String): Result<String> = runCatching {
        val entry = Regex("""^\s*${Regex.escape(alias)}\s*=\s*"([^"]*)".*$""")
        var table = ""
        var version: String? = null
        read("gradle/libs.versions.toml").lines().forEach { line ->
            TABLE_HEADER.matchEntire(line)?.let { table = it.groupValues[1] }
            if (table == "versions" && version == null) version = entry.matchEntire(line)?.groupValues?.get(1)
        }
        version ?: error("no version alias '$alias' in the [versions] table of gradle/libs.versions.toml in $dir")
    }

    /**
     * Runs one `tasks --all` invocation over [projectPaths] (for example `:graphics-core`).
     *
     * @return the task names of each project path, read from the lines `<name> - <description>` under its
     *   `> Task <path>:tasks` header.
     * @throws org.gradle.testkit.runner.UnexpectedBuildFailure if the build fails.
     */
    fun taskNames(projectPaths: List<String>): Map<String, Set<String>> {
        val output = build(*projectPaths.flatMap { listOf("$it:tasks", "--all") }.toTypedArray()).output
        val names = projectPaths.associateWith { mutableSetOf<String>() }
        var section: MutableSet<String>? = null
        output.lineSequence().forEach { line ->
            if (line.startsWith("> ")) {
                section = TASKS_HEADER.matchEntire(line)?.let { names[it.groupValues[1]] }
            } else {
                TASK_LINE.find(line)?.let { section?.add(it.groupValues[1]) }
            }
        }
        return names
    }

    private fun logRestored(report: RestoreReport) {
        if (report.rewritten != 0 || report.deleted != 0) {
            log.info("workspace.restored rewritten={} deleted={}", report.rewritten, report.deleted)
        }
    }

    companion object {
        private val log = LoggerFactory.getLogger(RealBuildWorkspace::class.java)

        private const val WRAPPER = "wrapper"
        private const val REPO_ROOT = "spartangraphics.repoRoot"
        private const val TESTKIT_ROOT = "spartangraphics.testkit.root"
        private const val SHARED_GRADLE_HOME = "spartangraphics.testkit.sharedGradleHome"

        private val OUTPUT_SEGMENTS = setOf("build", ".gradle", ".kotlin")
        private val FORBIDDEN_TASKS = setOf("check", "build", "allTests", "jsTest", "jsNodeTest", "jsBrowserTest")
        private val COMMON_ARGUMENTS = listOf(
            "--no-build-cache",
            "--stacktrace",
            "--console=plain",
            "-Pkotlin.compiler.execution.strategy=in-process", // no Kotlin daemon outlives the test JVM
            "-Dorg.gradle.vfs.watch=false",
            // idle nested daemons exit and release their locks on build/testkit
            "-Dorg.gradle.daemon.idletimeout=120000",
        )

        private val COPIED_FILES = setOf(
            "settings.gradle.kts",
            "build.gradle.kts",
            "gradle.properties",
            "gradle/libs.versions.toml",
            ".gitattributes",
            "build-logic/settings.gradle.kts",
            "build-logic/build.gradle.kts",
        )
        private val COPIED_TREES = listOf(
            Regex("build-logic/src/main(/.*)?"),
            Regex("graphics-[^/]+(/.*)?"),
            Regex("kotlin-js-store(/.*)?"),
        )
        private val COPIED_PARENTS = setOf("gradle", "build-logic", "build-logic/src")

        private val TABLE_HEADER = Regex("""^\s*\[([^\]]+)]\s*(#.*)?$""")
        private val TASKS_HEADER = Regex("""^> Task (:\S+):tasks\b.*$""")
        private val TASK_LINE = Regex("""^(\w+) - """)
        private const val CONTRACT_PREFIX = "CONTRACT "

        /** The copy of the real build that runs on the Gradle running the tests; created and synced on first use. */
        val shared: RealBuildWorkspace by lazy { create(gradleVersion = null).getOrThrow() }

        /**
         * A separate copy, with its own `build-logic/build`, synced now, whose nested runs use Gradle [gradleVersion].
         */
        fun fresh(gradleVersion: String): RealBuildWorkspace = create(gradleVersion).getOrThrow()

        /** The real repository's root, from the system property the heavy test tasks set. */
        fun repoRoot(): Result<File> = runCatching {
            val path = System.getProperty(REPO_ROOT)?.takeIf(String::isNotBlank)
                ?: missingProperty(
                    REPO_ROOT,
                    "system property $REPO_ROOT is not set; run through :build-logic:integrationTest",
                )
            File(path).also {
                check(it.isDirectory) { "the repository root $it named by $REPO_ROOT is not a directory" }
            }
        }

        /**
         * Whether [relativePath] (`/`-separated) is build output: its first or second segment is `build`, `.gradle` or
         * `.kotlin`. The rule is positional so the package directory `.../com/spartanlabs/graphics/build/` stays
         * source.
         */
        fun isBuildOutput(relativePath: String): Boolean = relativePath.split('/').take(2).any { it in OUTPUT_SEGMENTS }

        /**
         * The `CONTRACT <key>=<value>` lines of [output]; the value starts after the first `=`, and a repeated key
         * keeps its last value.
         */
        fun contract(output: String): Map<String, String> = output.lineSequence()
            .filter { it.startsWith(CONTRACT_PREFIX) && '=' in it }
            .map { it.removePrefix(CONTRACT_PREFIX) }
            .associate { it.substringBefore('=') to it.substringAfter('=') }

        /**
         * The text of the classpath resource `/probes/<name>.probe`.
         *
         * @throws IllegalStateException when the resource is missing.
         */
        fun probe(name: String): String = RealBuildWorkspace::class.java.getResource("/probes/$name.probe")?.readText()
            ?: throw IllegalStateException("probe resource /probes/$name.probe is missing")

        private fun create(gradleVersion: String?): Result<RealBuildWorkspace> = runCatching {
            val environment = loadEnvironment().getOrThrow()
            val dir = File(
                environment.testKitRoot,
                if (gradleVersion == null) "workspace" else "workspace-$gradleVersion",
            )
            val started = System.nanoTime()
            val report = TreeSnapshot.capture(environment.repoRoot, ::isCopied).restoreTo(dir).getOrThrow()
            log.info(
                "workspace.synced dir={} gradleVersion={} copied={} deleted={} millis={}",
                dir,
                gradleVersion ?: WRAPPER,
                report.rewritten,
                report.deleted,
                (System.nanoTime() - started) / 1_000_000,
            )
            RealBuildWorkspace(dir, gradleVersion, environment)
        }

        private fun loadEnvironment(): Result<Environment> = runCatching {
            Environment(
                repoRoot = repoRoot().getOrThrow(),
                testKitRoot = File(requiredProperty(TESTKIT_ROOT)),
                sharedGradleHome = requiredProperty(SHARED_GRADLE_HOME).toBoolean(),
                realGradleUserHome = realGradleUserHome(),
            )
        }

        private fun requiredProperty(name: String): String = System.getProperty(name)?.takeIf(String::isNotBlank)
            ?: missingProperty(
                name,
                "system property $name is not set; run through :build-logic:integrationTest, e2eTest or " +
                    "nonfunctionalTest",
            )

        private fun missingProperty(name: String, message: String): Nothing {
            log.warn("environment.property.missing name={}", name)
            throw IllegalStateException(message)
        }

        // Resolved as Gradle resolves it: the system property, then the environment variable, then ~/.gradle.
        private fun realGradleUserHome(): File = System.getProperty("gradle.user.home")
            ?.takeIf(String::isNotBlank)?.let(::File)
            ?: System.getenv("GRADLE_USER_HOME")?.takeIf(String::isNotBlank)?.let(::File)
            ?: File(System.getProperty("user.home"), ".gradle")

        private fun isCopied(relativePath: String): Boolean = !isBuildOutput(relativePath) &&
            (relativePath in COPIED_FILES || relativePath in COPIED_PARENTS ||
                COPIED_TREES.any { it.matches(relativePath) })

        private fun walk(root: File, include: (String) -> Boolean): Tree {
            val files = mutableListOf<String>()
            val dirs = mutableListOf<String>()
            if (!root.isDirectory) return Tree(files, dirs)
            root.walkTopDown()
                .onEnter { it == root || include(it.relativeTo(root).invariantSeparatorsPath) }
                .forEach { entry ->
                    if (entry == root) return@forEach
                    val relativePath = entry.relativeTo(root).invariantSeparatorsPath
                    when {
                        entry.isDirectory -> dirs += relativePath
                        include(relativePath) -> files += relativePath
                    }
                }
            return Tree(files, dirs)
        }

        private fun deleteTree(file: File) {
            check(file.deleteRecursively() || !file.exists()) { "could not delete $file" }
        }
    }
}
