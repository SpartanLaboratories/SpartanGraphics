// The included build that supplies the spartangraphics.* convention plugins (src/main/kotlin/*.gradle.kts) and their
// helpers (com.spartanlabs.graphics.build), with the tests of both, one package per test set.

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.time.Duration // in the test wiring below, `java.time.Duration` would resolve `java` to the java extension
//endregion

plugins {
    // kotlin-dsl supplies Gradle's embedded Kotlin and the precompiled-script-plugin machinery.
    // Never give it a version; never apply kotlin("jvm") or the Kotlin Gradle plugin to this build (they are
    // dependencies below, not plugins here).
    `kotlin-dsl`
}

//region The plugins the conventions apply
dependencies {
    // The four plugins the conventions apply by id, as plugin-marker dependencies derived from the SAME four catalog
    // aliases the root build's plugins {} block applies, so the two cannot disagree on a version.
    implementation(plugin(libs.plugins.kotlin.multiplatform))
    implementation(plugin(libs.plugins.kotlin.jvm))
    implementation(plugin(libs.plugins.dokka))
    implementation(plugin(libs.plugins.vanniktech.publish))
}

// Marker coordinates for a catalog [plugins] alias (the helper Gradle's version-catalog documentation shows).
fun DependencyHandlerScope.plugin(plugin: Provider<PluginDependency>): Provider<String> =
    plugin.map { "${it.pluginId}:${it.pluginId}.gradle.plugin:${it.version.requiredVersion}" }
//endregion

//region Tests of the build logic: dependencies and shared settings
// The component and deterministic sets run in `test`: in-process, seconds, part of `check`.
// The integration, e2e and nonfunctional sets run in three separate tasks that spawn nested Gradle builds. They are
// not part of `check` (a root `./gradlew build` never runs an included build's tests anyway); CI and developers name
// them.

dependencies {
    testImplementation(platform(libs.junit.bom))
    testImplementation(libs.junit.jupiter)
    testImplementation(libs.mockk)
    // Gradle 9 no longer supplies the JUnit Platform launcher to a Test task; it must be declared.
    testRuntimeOnly(libs.junit.platform.launcher)
    // No logback and no kotlin-logging: kotlin-dsl's gradleApi() ships its own SLF4J provider, and a second one would
    // conflict.
}

// Plain strings, resolved at configuration time: the Test tasks hand them to the test JVM as system properties.
// build-logic sits directly under the repository root, so ".." is that root.
val testRepoRoot: String = layout.projectDirectory.dir("..").asFile.absolutePath
// Lever for Windows path length: "-Pspartangraphics.testkitRoot=C:\sg-tk" moves every nested workspace and the TestKit
// home.
val testKitRootPath: String = providers.gradleProperty("spartangraphics.testkitRoot")
    .orElse(layout.buildDirectory.dir("testkit").map { it.asFile.absolutePath })
    .get()
val heavyTestSets = mapOf(
    "integrationTest" to "integration",
    "e2eTest" to "e2e",
    "nonfunctionalTest" to "nonfunctional",
)

tasks.withType<Test>().configureEach {
    useJUnitPlatform()
    systemProperty("spartangraphics.repoRoot", testRepoRoot)
    // `Test` is a @CacheableTask and org.gradle.caching=true: without this, a run could be loaded from the build cache
    // while the repository files these tests read (not declared inputs) had changed, and test nothing.
    outputs.doNotCacheIf("these tests read repository files that are not declared task inputs") { true }
    testLogging {
        events("failed", "skipped")
        exceptionFormat = org.gradle.api.tasks.testing.logging.TestExceptionFormat.FULL
    }
}
//endregion

//region Tests of the build logic: the tasks
// The component and deterministic sets. The heavy packages are excluded by name, so a new heavy class cannot slip into
// `check`.
tasks.test {
    filter {
        heavyTestSets.values.forEach { testSet -> excludeTestsMatching("com.spartanlabs.testing.$testSet.*") }
    }
}

// The integration, e2e and nonfunctional sets: nested Gradle builds against a copy of the real build.
heavyTestSets.forEach { (taskName, testSet) ->
    tasks.register<Test>(taskName) {
        group = "verification"
        description = "Test set $testSet: TestKit runs against a copy of the real build (nested Gradle builds)."
        testClassesDirs = sourceSets.test.get().output.classesDirs
        classpath = sourceSets.test.get().runtimeClasspath
        filter {
            includeTestsMatching("com.spartanlabs.testing.$testSet.*")
        }
        // The build under test is a set of files outside this task's declared inputs, so the task must never be skipped
        // as up to date.
        outputs.upToDateWhen { false }
        maxParallelForks = 1 // the classes of a set change one shared workspace
        // the test JVM only drives TestKit; the nested daemons take org.gradle.jvmargs from the copied
        // gradle.properties
        maxHeapSize = "1g"
        // Far above a normal run, so only a hung nested build reaches it. The task then fails, and neither the test JVM
        // nor the nested daemon is left running.
        timeout.set(Duration.ofMinutes(30))
        systemProperty("org.gradle.testkit.dir", "$testKitRootPath/gradle-home")
        systemProperty("spartangraphics.testkit.root", testKitRootPath)
        // On CI the nested builds share the runner's Gradle user home, so setup-gradle's cache covers them. Locally
        // they keep TestKit's isolated home, so a developer's ~/.gradle/gradle.properties cannot leak in.
        systemProperty(
            "spartangraphics.testkit.sharedGradleHome",
            providers.environmentVariable("CI").isPresent.toString(),
        )
    }
}
// The suites change one shared workspace, and unordered tasks may run in parallel. Each suite is ordered after every
// earlier one, not only the one before it, because an order through a task that is not in the run does not hold.
tasks.named("e2eTest") { mustRunAfter("integrationTest") }
tasks.named("nonfunctionalTest") { mustRunAfter("integrationTest", "e2eTest") }
//endregion
