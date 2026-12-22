package com.spartanlabs.testing.component.graphics.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.graphics.build.catalog
import com.spartanlabs.graphics.build.kotlinFloor
import com.spartanlabs.graphics.build.library
import com.spartanlabs.graphics.build.version
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Optional
// 3.3 Third party
import org.gradle.api.GradleException
import org.gradle.api.Project
import org.gradle.api.artifacts.MinimalExternalModuleDependency
import org.gradle.api.artifacts.VersionCatalog
import org.gradle.api.artifacts.VersionCatalogsExtension
import org.gradle.api.artifacts.VersionConstraint
import org.gradle.api.plugins.ExtensionContainer
import org.gradle.api.provider.Provider
import org.gradle.api.reflect.TypeOf
import org.jetbrains.kotlin.gradle.dsl.KotlinVersion
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import io.mockk.every
import io.mockk.mockk
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertNotNull
import org.junit.jupiter.api.Assertions.assertTrue
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.assertThrows
//endregion

/**
 * Set: component. Guards: the catalog helpers `VersionCatalog.version`, `VersionCatalog.library` and
 * `VersionCatalog.kotlinFloor`, against a mocked catalog: their results and the messages of a missing or invalid entry;
 * and `Project.catalog`'s message, against a mocked project, when the build registers no `libs` catalog.
 */
class CatalogTest {
    private val catalog = mockk<VersionCatalog>()

    private fun stubVersion(alias: String, required: String) {
        val constraint = mockk<VersionConstraint>()
        every { constraint.requiredVersion } returns required
        every { catalog.findVersion(alias) } returns Optional.of(constraint)
    }

    @Test
    fun `version returns the required version of an existing alias`() {
        stubVersion("kotlin-floor", "2.2.0")

        assertEquals("2.2.0", catalog.version("kotlin-floor"))
    }

    @Test
    fun `version of a missing alias names the catalog file, the table and the alias`() {
        every { catalog.findVersion("nope") } returns Optional.empty()

        val message = assertThrows<GradleException> { catalog.version("nope") }.message.orEmpty()

        listOf("gradle/libs.versions.toml", "[versions]", "nope").forEach { assertTrue(it in message, message) }
    }

    @Test
    fun `library of a missing alias names the catalog file, the table and the alias`() {
        every { catalog.findLibrary("nope") } returns Optional.empty<Provider<MinimalExternalModuleDependency>>()

        val message = assertThrows<GradleException> { catalog.library("nope") }.message.orEmpty()

        listOf("gradle/libs.versions.toml", "[libraries]", "nope").forEach { assertTrue(it in message, message) }
    }

    @Test
    fun `kotlinFloor turns the catalog floor into the language version`() {
        stubVersion("kotlin-floor", "2.2.0")

        assertEquals(KotlinVersion.KOTLIN_2_2, catalog.kotlinFloor())
    }

    @Test
    fun `kotlinFloor with an invalid floor fails naming the catalog key`() {
        stubVersion("kotlin-floor", "9.9.0")

        // The single place the floor's Result becomes an exception.
        val failure = assertThrows<GradleException> { catalog.kotlinFloor() }

        val message = failure.message.orEmpty()
        assertTrue("kotlin-floor" in message, message)
        assertNotNull(failure.cause, message)
    }

    @Test
    fun `catalog of a build without the libs catalog names the catalog and its file`() {
        val catalogs = mockk<VersionCatalogsExtension>()
        every { catalogs.find("libs") } returns Optional.empty()
        val extensions = mockk<ExtensionContainer>()
        every { extensions.getByType(any<TypeOf<VersionCatalogsExtension>>()) } returns catalogs
        val project = mockk<Project>()
        every { project.extensions } returns extensions

        val message = assertThrows<GradleException> { project.catalog }.message.orEmpty()

        listOf("'libs'", "gradle/libs.versions.toml").forEach { assertTrue(it in message, message) }
    }
}
