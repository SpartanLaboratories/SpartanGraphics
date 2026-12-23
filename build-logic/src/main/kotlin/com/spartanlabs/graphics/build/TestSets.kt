package com.spartanlabs.graphics.build

//region 3. Utility / Catch-all
// 3.3 Third party
import org.gradle.api.GradleException
import org.gradle.api.Project
import org.gradle.api.provider.Provider
import org.gradle.api.tasks.testing.AbstractTestTask
import org.gradle.kotlin.dsl.withType
//endregion

private const val GATING = "gating"

/**
 * Pure. Parses the value of `-PtestSet`.
 *
 * `null` or blank gives success with an empty list (no filter). Entries are comma-separated, trimmed, blank entries
 * are ignored, duplicates are dropped and the request order is kept. Matching is case-sensitive.
 *
 * @param raw the raw property value, or `null` when unset.
 * @param known the selectable set names ([SpartanBuild.TEST_SETS] in the build).
 * @return success with the requested sets, or failure (an [IllegalArgumentException]) whose message names every
 *   unknown value and lists [known]; when `gating` is one of the unknown values the message adds that the gating set
 *   is the pre-commit run described in `CONTRIBUTING.md`, section "Test sets", and has no package, so selecting it
 *   would select nothing.
 */
internal fun parseTestSets(raw: String?, known: List<String>): Result<List<String>> {
    val requested = raw.orEmpty().split(',').map(String::trim).filter(String::isNotEmpty).distinct()
    val unknown = requested.filterNot(known::contains)
    return if (unknown.isEmpty()) Result.success(requested)
    else Result.failure(IllegalArgumentException(unknownSetsMessage(unknown, known)))
}

private fun unknownSetsMessage(unknown: List<String>, known: List<String>): String = buildString {
    append("Unknown -PtestSet value(s) $unknown; expected a comma-separated subset of $known.")
    if (GATING in unknown) {
        append(
            " 'gating' is not selectable: the gating set is the pre-commit run described in CONTRIBUTING.md, section " +
                "\"Test sets\", and has no package.",
        )
    }
}

/**
 * Pure. The filter pattern that selects a test set: every test class in the package `com.spartanlabs.testing.<testSet>`
 * and below it, in any module, on any target.
 *
 * @param testSet a name from [SpartanBuild.TEST_SETS].
 * @return `com.spartanlabs.testing.<testSet>.*`.
 */
internal fun testSetFilterPattern(testSet: String): String = "com.spartanlabs.testing.$testSet.*"

/**
 * Applies `-PtestSet` to every test task of this project, `jvmTest`, `jsNodeTest` and `test` alike, including tasks
 * registered after this call (`configureEach`). With sets requested each task includes only the matching packages and
 * tolerates "no tests found" (a set with no tests on a target is a green no-op). With none requested nothing changes
 * and `check` runs every set.
 *
 * This is the one place a failed parse becomes an exception. The property is read at configuration time, so it is a
 * configuration-cache input; in a composite build the including build's `-P` value reaches this build, and an unknown
 * set fails with this build's message.
 *
 * @param requested the raw `-PtestSet` value; defaults to the Gradle property `testSet`.
 * @throws GradleException (cause: the parser's failure) when the requested value names an unknown set.
 */
internal fun Project.configureTestSets(requested: Provider<String> = providers.gradleProperty("testSet")) {
    val testSets = parseTestSets(requested.orNull, SpartanBuild.TEST_SETS).getOrElse { cause ->
        throw GradleException(cause.message ?: "Invalid -PtestSet.", cause)
    }
    if (testSets.isEmpty()) return
    logger.info("Test sets selected for {}: {}", path, testSets)
    tasks.withType<AbstractTestTask>().configureEach {
        // A set with no tests on this target is a no-op, not a failure.
        filter.isFailOnNoMatchingTests = false
        testSets.forEach { filter.includeTestsMatching(testSetFilterPattern(it)) }
    }
}
