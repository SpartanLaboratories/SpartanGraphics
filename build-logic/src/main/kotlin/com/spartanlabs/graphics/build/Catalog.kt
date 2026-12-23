package com.spartanlabs.graphics.build

//region 3. Utility / Catch-all
// 3.3 Third party
import org.gradle.api.GradleException
import org.gradle.api.Project
import org.gradle.api.artifacts.MinimalExternalModuleDependency
import org.gradle.api.artifacts.VersionCatalog
import org.gradle.api.artifacts.VersionCatalogsExtension
import org.gradle.api.provider.Provider
import org.gradle.kotlin.dsl.getByType
import org.jetbrains.kotlin.gradle.dsl.KotlinVersion
//endregion

private const val CATALOG_NAME = "libs"
private const val CATALOG_FILE = "gradle/libs.versions.toml"

/**
 * The version catalog `libs` of the build this project belongs to.
 *
 * @throws GradleException if no catalog named `libs` is registered (a settings misconfiguration).
 */
internal val Project.catalog: VersionCatalog
    // Precompiled script plugins have no generated `libs` accessors, so every lookup in build-logic goes through here.
    get() = extensions.getByType<VersionCatalogsExtension>().find(CATALOG_NAME).orElseThrow {
        GradleException(
            "No version catalog '$CATALOG_NAME' is registered; $CATALOG_FILE must be the build's default catalog.",
        )
    }

/**
 * The required version of the catalog's `[versions]` entry [alias].
 *
 * @param alias the entry name as written in the TOML (dashes, e.g. `kotlin-floor`).
 * @return the entry's required version string.
 * @throws GradleException naming [CATALOG_FILE], the table `[versions]` and [alias] when the entry is missing.
 */
internal fun VersionCatalog.version(alias: String): String =
    findVersion(alias).map { it.requiredVersion }.orElseThrow { missingEntry("[versions]", alias) }

/**
 * The `[libraries]` entry [alias] as a dependency provider (versionless entries take their version from a BOM).
 *
 * @param alias the entry name as written in the TOML.
 * @return a provider that can be passed to `api`, `implementation`, `platform(...)` and friends.
 * @throws GradleException naming [CATALOG_FILE], the table `[libraries]` and [alias] when the entry is missing.
 */
internal fun VersionCatalog.library(alias: String): Provider<MinimalExternalModuleDependency> =
    findLibrary(alias).orElseThrow { missingEntry("[libraries]", alias) }

/**
 * The consumer floor's language and API version, derived from the catalog's `kotlin-floor` (for example `2.2.0` gives
 * 2.2). This is the single place a floor failure becomes a `GradleException`; the parsing is [parseKotlinFloor].
 *
 * @return the Kotlin language level to pass to [applyFloor].
 * @throws GradleException without a cause when the `kotlin-floor` entry is missing, or with the parser's failure as its
 *   cause when the entry is malformed or unsupported.
 */
internal fun VersionCatalog.kotlinFloor(): KotlinVersion =
    parseKotlinFloor(version(KOTLIN_FLOOR_KEY)).getOrElse { cause ->
        throw GradleException(cause.message ?: "Invalid catalog entry '$KOTLIN_FLOOR_KEY'.", cause)
    }

private fun missingEntry(table: String, alias: String) =
    GradleException("$CATALOG_FILE has no $table entry '$alias'.")
