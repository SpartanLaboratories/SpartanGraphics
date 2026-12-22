package com.spartanlabs.testing.component.graphics.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.graphics.build.VerifyDokkaSourceSets
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
// 3.3 Third party
import org.gradle.api.GradleException
import org.gradle.api.Project
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import org.gradle.testfixtures.ProjectBuilder
import org.junit.jupiter.api.Assertions.assertTrue
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.assertDoesNotThrow
import org.junit.jupiter.api.assertThrows
import org.junit.jupiter.api.io.TempDir
//endregion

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
