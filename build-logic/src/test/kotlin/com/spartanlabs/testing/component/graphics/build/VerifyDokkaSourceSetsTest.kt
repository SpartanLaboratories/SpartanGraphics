package com.spartanlabs.testing.component.graphics.build

import com.spartanlabs.graphics.build.VerifyDokkaSourceSets
import org.gradle.api.GradleException
import org.gradle.api.Project
import org.gradle.testfixtures.ProjectBuilder
import org.junit.jupiter.api.Assertions.assertTrue
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.assertDoesNotThrow
import org.junit.jupiter.api.assertThrows
import org.junit.jupiter.api.io.TempDir
import java.io.File

/**
 * Set: component. Guards: the `VerifyDokkaSourceSets` task, which fails a module whose Dokka configuration documents no
 * source set (the empty site that follows when Dokka cannot load `KotlinBasePlugin`).
 */
class VerifyDokkaSourceSetsTest {
    @TempDir
    lateinit var projectDir: File

    @TempDir
    lateinit var gradleUserHome: File

    private fun project(): Project =
        ProjectBuilder.builder().withProjectDir(projectDir).withGradleUserHomeDir(gradleUserHome).build()

    private fun verifyTask(sourceSets: List<String>, module: String): VerifyDokkaSourceSets =
        project().tasks.register("verifyDokkaSourceSets", VerifyDokkaSourceSets::class.java) {
            documentedSourceSets.set(sourceSets)
            modulePath.set(module)
        }.get()

    @Test
    fun `no documented source set fails naming the module and KotlinBasePlugin`() {
        val task = verifyTask(sourceSets = emptyList(), module = ":graphics-core")

        val failure = assertThrows<GradleException> { task.verify() }

        val message = failure.message.orEmpty()
        assertTrue(":graphics-core" in message, message)
        assertTrue("KotlinBasePlugin" in message, message)
    }

    @Test
    fun `documented source sets pass`() {
        val task = verifyTask(sourceSets = listOf("commonMain", "jvmMain"), module = ":graphics-core")

        assertDoesNotThrow { task.verify() }
    }
}
