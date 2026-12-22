package com.spartanlabs.testing.component.graphics.build

import com.spartanlabs.graphics.build.configureTestSets
import org.gradle.api.GradleException
import org.gradle.api.Project
import org.gradle.api.tasks.testing.Test
import org.gradle.testfixtures.ProjectBuilder
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertFalse
import org.junit.jupiter.api.Assertions.assertNotNull
import org.junit.jupiter.api.Assertions.assertTrue
import org.junit.jupiter.api.assertThrows
import org.junit.jupiter.api.io.TempDir
import java.io.File
import org.junit.jupiter.api.Test as JUnitTest

/**
 * Set: component. Guards: `Project.configureTestSets`, which turns a `-PtestSet` request into include patterns on every
 * test task of a project and fails on an unknown set.
 */
class ConfigureTestSetsTest {
    @TempDir
    lateinit var projectDir: File

    @TempDir
    lateinit var gradleUserHome: File

    private val requestedPatterns = setOf(
        "com.spartanlabs.testing.component.*",
        "com.spartanlabs.testing.deterministic.*",
    )

    // The java plugin registers the `test` task of type Test.
    private fun javaProject(): Project =
        ProjectBuilder.builder().withProjectDir(projectDir).withGradleUserHomeDir(gradleUserHome).build()
            .also { it.plugins.apply("java") }

    @JUnitTest
    fun `known sets become include patterns and stop failing on no match`() {
        val project = javaProject()

        project.configureTestSets(requested = project.provider { "component,deterministic" })

        val filter = (project.tasks.getByName("test") as Test).filter
        assertEquals(requestedPatterns, filter.includePatterns)
        assertFalse(filter.isFailOnNoMatchingTests)
    }

    @JUnitTest
    fun `a task registered after the call is filtered too`() {
        val project = javaProject()

        project.configureTestSets(requested = project.provider { "component,deterministic" })
        val extraTest = project.tasks.register("extraTest", Test::class.java).get()

        assertEquals(requestedPatterns, extraTest.filter.includePatterns)
    }

    @JUnitTest
    fun `an absent request leaves the filter untouched`() {
        val project = javaProject()

        project.configureTestSets(requested = project.provider<String> { null })

        val filter = (project.tasks.getByName("test") as Test).filter
        assertEquals(emptySet<String>(), filter.includePatterns)
        assertTrue(filter.isFailOnNoMatchingTests)
    }

    @JUnitTest
    fun `an unknown set fails with a message naming the property`() {
        val project = javaProject()

        // configureTestSets parses the request when it is called, so the call itself throws.
        val failure = assertThrows<GradleException> {
            project.configureTestSets(requested = project.provider { "bogus" })
        }

        val message = failure.message.orEmpty()
        assertTrue("testSet" in message, message)
        assertTrue("bogus" in message, message)
        assertNotNull(failure.cause, message)
    }
}
