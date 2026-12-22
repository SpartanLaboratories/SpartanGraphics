package com.spartanlabs.graphics.build

//region 2. Intended Function
import org.jetbrains.kotlin.gradle.dsl.JvmDefaultMode
import org.jetbrains.kotlin.gradle.dsl.KotlinCommonCompilerOptions
import org.jetbrains.kotlin.gradle.dsl.KotlinJvmCompilerOptions
import org.jetbrains.kotlin.gradle.dsl.KotlinVersion // the Gradle DSL enum, not kotlin.KotlinVersion
//endregion

/** The catalog key of the consumer floor; used in every message about it. */
internal const val KOTLIN_FLOOR_KEY = "kotlin-floor"

// <major>.<minor>, then optionally a dot and anything: what follows the minor version is not read.
//language=RegExp
private val FLOOR_LEVEL = Regex("""^(\d+)\.(\d+)(?:\..*)?$""")

/**
 * Pure. Maps a floor version string to the Kotlin language level it implies: the first two components.
 * Surrounding whitespace is ignored. `"2.2.0"`, `"2.2.21"` and `"2.2"` give [KotlinVersion.KOTLIN_2_2].
 *
 * @param version the value of the catalog's [KOTLIN_FLOOR_KEY] entry.
 * @return success with the language level, or failure (an [IllegalArgumentException]) whose message names the
 *   catalog key [KOTLIN_FLOOR_KEY] when the string has no numeric `major.minor` prefix (`""`, `"2"`, `"2.x.0"`) or the
 *   level is not one the Kotlin Gradle plugin on this build's classpath supports (`"9.9.0"`).
 */
internal fun parseKotlinFloor(version: String): Result<KotlinVersion> {
    val level = FLOOR_LEVEL.matchEntire(version.trim())?.let { "${it.groupValues[1]}.${it.groupValues[2]}" }
        ?: return Result.failure(
            IllegalArgumentException(
                "Catalog entry '$KOTLIN_FLOOR_KEY' is '$version'; expected <major>.<minor>[.<patch>], for example " +
                    "2.2.0.",
            )
        )
    return runCatching { KotlinVersion.fromVersion(level) }.fold(
        onSuccess = { Result.success(it) },
        onFailure = {
            Result.failure(
                IllegalArgumentException(
                    "Catalog entry '$KOTLIN_FLOOR_KEY' is '$version'; the Kotlin Gradle plugin does not know " +
                        "language level $level.",
                    it,
                )
            )
        },
    )
}

/**
 * The consumer floor: the metadata this module writes and the library API it may use both follow [floor]. Set at the
 * extension level, so it covers every target and shared source set. The js/web klib ABI still follows the compiler;
 * `coreLibrariesVersion` is not lowered.
 *
 * @param floor the language and API level, from [kotlinFloor].
 */
internal fun KotlinCommonCompilerOptions.applyFloor(floor: KotlinVersion) {
    languageVersion.set(floor)
    apiVersion.set(floor)
}

/**
 * The JVM bytecode level plus the published default-method shape: `DefaultImpls` are also emitted, so a consumer on an
 * older Kotlin that implements a published interface still compiles.
 */
internal fun KotlinJvmCompilerOptions.applyJvmShape() {
    jvmTarget.set(SpartanBuild.JVM_TARGET)
    // The compiler's own default depends on the language level, which applyFloor sets.
    jvmDefault.set(JvmDefaultMode.ENABLE)
}
