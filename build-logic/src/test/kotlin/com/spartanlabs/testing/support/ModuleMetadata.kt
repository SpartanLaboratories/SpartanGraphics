package com.spartanlabs.testing.support

import groovy.json.JsonSlurper
import java.io.File

/**
 * The variants of a Gradle module metadata file (`module.json`, format 1.1), as far as the published-metadata tests
 * read them. Attribute values are stringified (`21` becomes `"21"`, `true` becomes `"true"`), so assertions compare
 * strings. Immutable.
 *
 * @property variants the variants in file order.
 */
internal class ModuleMetadata private constructor(val variants: List<Variant>) {
    /**
     * A dependency or a dependency constraint of a variant.
     *
     * @property requires the `version.requires` value, or `null` when absent.
     * @property strictly the `version.strictly` value, or `null` when absent.
     */
    data class Dependency(
        val group: String,
        val module: String,
        val requires: String?,
        val strictly: String?,
        val endorseStrictVersions: Boolean,
        val attributes: Map<String, String>,
    )

    /** A published variant: its name, attributes, dependencies and dependency constraints. */
    data class Variant(
        val name: String,
        val attributes: Map<String, String>,
        val dependencies: List<Dependency>,
        val dependencyConstraints: List<Dependency>,
    ) {
        /** The first dependency on [module], or `null`. */
        fun dependency(module: String): Dependency? = dependencies.firstOrNull { it.module == module }
    }

    /** @return the variant, or a failure naming [name] and the variants present. */
    fun variant(name: String): Result<Variant> = variants.firstOrNull { it.name == name }?.let { Result.success(it) }
        ?: Result.failure(
            NoSuchElementException(
                "no variant '$name' in the module metadata; variants present: ${variants.map { it.name }}",
            ),
        )

    companion object {
        /**
         * Parses Gradle module metadata 1.1 (`variants[].name/attributes/dependencies/dependencyConstraints`);
         * malformed JSON or a missing `variants` array is a failure.
         */
        fun parse(json: String): Result<ModuleMetadata> = runCatching {
            val root = JsonSlurper().parseText(json) as? Map<*, *> ?: error("the module metadata is not a JSON object")
            val variants = root["variants"] as? List<*> ?: error("the module metadata has no variants array")
            ModuleMetadata(
                variants.map { parseVariant(it as? Map<*, *> ?: error("a variant is not a JSON object: $it")) },
            )
        }

        /** Reads and parses [file]; an unreadable file is a failure naming it. */
        fun read(file: File): Result<ModuleMetadata> =
            runCatching { file.readText() }.mapCatching { parse(it).getOrThrow() }

        private fun parseVariant(variant: Map<*, *>): Variant = Variant(
            name = variant["name"]?.toString() ?: error("a variant has no name: $variant"),
            attributes = stringMap(variant["attributes"]),
            dependencies = (variant["dependencies"] as? List<*>).orEmpty().map { parseDependency(it as Map<*, *>) },
            dependencyConstraints = (variant["dependencyConstraints"] as? List<*>).orEmpty()
                .map { parseDependency(it as Map<*, *>) },
        )

        private fun parseDependency(dependency: Map<*, *>): Dependency {
            val version = dependency["version"] as? Map<*, *>
            return Dependency(
                group = dependency["group"]?.toString().orEmpty(),
                module = dependency["module"]?.toString().orEmpty(),
                requires = version?.get("requires")?.toString(),
                strictly = version?.get("strictly")?.toString(),
                endorseStrictVersions = dependency["endorseStrictVersions"] == true,
                attributes = stringMap(dependency["attributes"]),
            )
        }

        private fun stringMap(value: Any?): Map<String, String> =
            (value as? Map<*, *>).orEmpty().entries.associate { (key, entry) -> key.toString() to entry.toString() }
    }
}
