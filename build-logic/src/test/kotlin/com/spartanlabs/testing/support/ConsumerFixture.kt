package com.spartanlabs.testing.support

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

/**
 * A generated consumer build that includes a [RealBuildWorkspace] the way a game build does: `includeBuild(...)` under
 * the name `graphics`, a Kotlin 2.1.20 JVM library, and `api` dependencies on the `graphics-bom` platform and on
 * `graphics-desktop`, both at the shared version. Its source uses a class `Probe` that no module declares, so the
 * consumer compiles only while the workspace holds a probe source that declares it.
 *
 * The foojay version, the project version and the daemon's `org.gradle.jvmargs` are read from the workspace, so the
 * fixture cannot drift from the build it includes. The consumer is a root build, so only its own `gradle.properties`
 * sets its daemon heap.
 *
 * @property dir the consumer's project directory.
 */
internal class ConsumerFixture private constructor(
    val dir: File,
    private val workspaceDir: File,
    private val foojayVersion: String,
    private val projectVersion: String,
    private val daemonJvmArgs: String,
) {
    /**
     * (Re)writes `build.gradle.kts` of the consumer. With [jvmTarget] other than 21 the Java and Kotlin targets are
     * pinned to it, so a [jvmTarget] of 17 makes the consumer ask for Java 17 artifacts.
     *
     * @param jvmTarget the Java feature release the consumer compiles for.
     */
    fun writeBuild(jvmTarget: Int = 21) {
        val pinnedTarget = if (jvmTarget == 21) "" else
            //language=kotlin
            """
            |java { sourceCompatibility = JavaVersion.VERSION_$jvmTarget; targetCompatibility = JavaVersion.VERSION_$jvmTarget }
            |kotlin { compilerOptions { jvmTarget.set(org.jetbrains.kotlin.gradle.dsl.JvmTarget.JVM_$jvmTarget) } }
            |""".trimMargin()
        File(dir, "build.gradle.kts").writeText(
            //language=kotlin
            """
            |plugins {
            |    `java-library`
            |    kotlin("jvm") version "2.1.20"
            |}
            |repositories { mavenCentral() }
            |dependencies {
            |    api(platform("io.github.spartanlaboratories:graphics-bom:$projectVersion"))
            |    api("io.github.spartanlaboratories:graphics-desktop:$projectVersion")
            |}
            |""".trimMargin() + pinnedTarget,
        )
    }

    private fun writeFixedFiles() {
        dir.mkdirs()
        File(dir, "gradle.properties").writeText("org.gradle.jvmargs=$daemonJvmArgs\n")
        File(dir, "settings.gradle.kts").writeText(
            //language=kotlin
            """
            |plugins { id("org.gradle.toolchains.foojay-resolver-convention") version "$foojayVersion" }
            |rootProject.name = "consumer"
            |includeBuild("${workspaceDir.invariantSeparatorsPath}") { name = "graphics" } // an explicit name makes ":graphics:graphics-desktop:test" addressable
            |""".trimMargin(),
        )
        // A real source file, so compileKotlin resolves the classpath instead of skipping as NO-SOURCE.
        File(dir, "src/main/kotlin/Consumer.kt").apply { parentFile.mkdirs() }
            .writeText("fun main() = println(Probe())\n")
    }

    companion object {
        // The plugin's line in the workspace's settings.gradle.kts; group 1 is its version.
        //language=RegExp
        private val FOOJAY = Regex("""id\("org\.gradle\.toolchains\.foojay-resolver-convention"\) version "([^"]+)"""")

        /**
         * Deletes the consumer's `build` directory, then writes `settings.gradle.kts`, `build.gradle.kts`,
         * `gradle.properties` and one source file into [dir]. Blocks the calling thread until every file is written.
         *
         * @param workspace the copy of the real build the consumer includes.
         * @param dir the consumer's project directory; created when it does not exist.
         * @return the fixture, or a failure naming the missing foojay version, `version=` or `org.gradle.jvmargs=`
         * line, or the `build` directory it could not delete.
         */
        fun create(workspace: RealBuildWorkspace, dir: File): Result<ConsumerFixture> = runCatching {
            val foojayVersion = FOOJAY.find(workspace.read("settings.gradle.kts"))?.groupValues?.get(1)
                ?: error("no foojay-resolver-convention version in the settings.gradle.kts of ${workspace.dir}")
            val projectVersion = workspace.gradleProperty("version").getOrThrow()
            val daemonJvmArgs = workspace.gradleProperty("org.gradle.jvmargs").getOrThrow()
            val buildOutput = File(dir, "build")
            check(buildOutput.deleteRecursively()) {
                "could not delete the consumer's build directory ${buildOutput.path}"
            }
            ConsumerFixture(dir, workspace.dir, foojayVersion, projectVersion, daemonJvmArgs).apply {
                writeFixedFiles()
                writeBuild()
            }
        }
    }
}
