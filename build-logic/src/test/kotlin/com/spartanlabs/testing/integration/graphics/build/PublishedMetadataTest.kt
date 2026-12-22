package com.spartanlabs.testing.integration.graphics.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.ModuleMetadata
import com.spartanlabs.testing.support.RealBuildWorkspace
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertNotNull
import org.junit.jupiter.api.Assertions.assertNull
import org.junit.jupiter.api.Assertions.assertTrue
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.TestInstance
//endregion

/**
 * Set: integration. Guards: what the publications declare: JDK 21 and the stdlib floor on the JVM variants, the
 * compiler's stdlib on the js variants, the BOM as an endorsing platform on every library variant with dependencies,
 * a sources variant in every library publication, the logging libraries in runtime variants only, the BOM's
 * constraints on exactly the library artifacts, the desktop POM's references, and the BOM on the js compile classpath.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class PublishedMetadataTest {
    private val workspace get() = RealBuildWorkspace.shared

    /** The publications of each project, by decapitalised publication name, and the `jsCompileClasspath` report. */
    private class Published(
        val metadata: Map<String, Map<String, ModuleMetadata>>,
        val poms: Map<String, Map<String, String>>,
        val jsCompileClasspath: String,
    )

    private val published by lazy {
        runCatching {
            val tasks = workspace.taskNames(PROJECTS)
            val publications = PROJECTS.associateWith { project -> publicationSuffixes(tasks.getValue(project)) }
            check(publications.mapValues { it.value.size } == EXPECTED_COUNTS) {
                "expected 3 publications in :graphics-core and 1 each in :graphics-desktop and :graphics-bom, " +
                    "found $publications; tasks: $tasks"
            }
            val picked = publications.flatMap { (project, suffixes) ->
                suffixes.flatMap {
                    listOf(
                        "$project:generateMetadataFileFor${it}Publication",
                        "$project:generatePomFileFor${it}Publication",
                    )
                }
            }
            val result = workspace.build(
                *picked.toTypedArray(),
                ":graphics-core:dependencies",
                "--configuration",
                "jsCompileClasspath",
            )
            Published(
                metadata = publications.mapValues { (project, suffixes) ->
                    suffixes.associate {
                        it.decapitalised() to ModuleMetadata.read(
                            publicationFile(project, it, "module.json"),
                        ).getOrThrow()
                    }
                },
                poms = publications.mapValues { (project, suffixes) ->
                    suffixes.associate {
                        it.decapitalised() to publicationFile(project, it, "pom-default.xml").readText()
                    }
                },
                jsCompileClasspath = taskSection(result.output, ":graphics-core:dependencies"),
            )
        }
    }

    private val version: String by lazy { workspace.gradleProperty("version").getOrThrow() }
    private val kotlin: String by lazy { workspace.catalogVersion("kotlin").getOrThrow() }

    // A publication counts only with both tasks, because its metadata and its POM are both read.
    private fun publicationSuffixes(tasks: Set<String>): List<String> = tasks
        .mapNotNull { METADATA_TASK.matchEntire(it)?.groupValues?.get(1) }
        .filter { "generatePomFileFor${it}Publication" in tasks }
        .sorted()

    private fun publicationFile(project: String, suffix: String, name: String) =
        workspace.dir.resolve("${project.removePrefix(":")}/build/publications/${suffix.decapitalised()}/$name")

    private fun metadata(project: String, publication: String): ModuleMetadata =
        published.getOrThrow().metadata.getValue(project).getValue(publication)

    @Test
    fun `graphics-core jvm variants require jvm 21 and the stdlib floor`() {
        listOf("jvmApiElements-published", "jvmRuntimeElements-published").forEach { name ->
            val variant = metadata(":graphics-core", "jvm").variant(name).getOrThrow()
            assertEquals("21", variant.attributes["org.gradle.jvm.version"], name)
            assertEquals(STDLIB_FLOOR, variant.dependency("kotlin-stdlib")?.requires, name)
        }
    }

    @Test
    fun `graphics-core root metadata requires the stdlib floor`() {
        val variant = metadata(":graphics-core", "kotlinMultiplatform").variant("metadataApiElements").getOrThrow()

        assertEquals(STDLIB_FLOOR, variant.dependency("kotlin-stdlib")?.requires)
    }

    @Test
    fun `graphics-core js variants require the compiler version of the stdlib`() {
        val variants = metadata(":graphics-core", "js").variants
            .filter { variant -> variant.dependencies.any { it.module == "kotlin-stdlib" } }

        assertTrue(variants.isNotEmpty(), "no graphics-core js variant depends on kotlin-stdlib")
        variants.forEach { variant ->
            val requires = variant.dependencies.filter { it.module == "kotlin-stdlib" }.map { it.requires }
            assertTrue(kotlin in requires, "${variant.name}: kotlin-stdlib requires $requires, expected $kotlin")
        }
    }

    @Test
    fun `graphics-desktop variants require jvm 21, the stdlib floor and graphics-core`() {
        listOf("apiElements", "runtimeElements").forEach { name ->
            val variant = metadata(":graphics-desktop", "maven").variant(name).getOrThrow()
            assertEquals("21", variant.attributes["org.gradle.jvm.version"], name)
            assertEquals(STDLIB_FLOOR, variant.dependency("kotlin-stdlib")?.requires, name)
            assertNotNull(variant.dependency("graphics-core"), "$name has no dependency on graphics-core")
        }
    }

    @Test
    fun `every library variant with dependencies carries the bom as an endorsing platform`() {
        listOf(":graphics-core", ":graphics-desktop").forEach { project ->
            published.getOrThrow().metadata.getValue(project).forEach { (publication, metadata) ->
                metadata.variants.filter { it.dependencies.isNotEmpty() }.forEach { variant ->
                    val bom = variant.dependency("graphics-bom")
                    val where = "$project $publication ${variant.name}"
                    assertNotNull(bom, "$where has no dependency on graphics-bom")
                    assertEquals("platform", bom!!.attributes["org.gradle.category"], where)
                    assertTrue(bom.endorseStrictVersions, "$where does not endorse the BOM's strict versions")
                }
            }
        }
    }

    @Test
    fun `every library publication has a sources variant`() {
        listOf(":graphics-core", ":graphics-desktop").forEach { project ->
            published.getOrThrow().metadata.getValue(project).forEach { (publication, metadata) ->
                assertTrue(
                    metadata.variants.any {
                        it.attributes["org.gradle.category"] == "documentation" &&
                            it.attributes["org.gradle.docstype"] == "sources"
                    },
                    "$project $publication has no sources variant: ${metadata.variants.map { it.name }}",
                )
            }
        }
    }

    @Test
    fun `the logging libraries reach consumers only through runtime variants`() {
        listOf(":graphics-core", ":graphics-desktop").forEach { project ->
            published.getOrThrow().metadata.getValue(project).forEach { (publication, metadata) ->
                metadata.variants.forEach { variant ->
                    val logging = variant.dependencies.map { it.module }.filter { it in LOGGING_MODULES }
                    val usage = variant.attributes["org.gradle.usage"].orEmpty()
                    assertTrue(
                        logging.isEmpty() || usage.endsWith("-runtime"),
                        "$project $publication ${variant.name} ($usage) declares $logging",
                    )
                }
            }
        }
        listOf(
            metadata(":graphics-core", "jvm").variant("jvmRuntimeElements-published"),
            metadata(":graphics-desktop", "maven").variant("runtimeElements"),
        ).map { it.getOrThrow() }.forEach { variant ->
            val logging = variant.dependencies.map { it.module }.filter { it in LOGGING_MODULES }.toSet()
            assertEquals(LOGGING_MODULES, logging, variant.name)
        }
    }

    @Test
    fun `the bom constrains exactly the library artifacts at the shared version`() {
        listOf("apiElements", "runtimeElements").forEach { name ->
            val constraints = metadata(":graphics-bom", "maven").variant(name).getOrThrow().dependencyConstraints
            assertEquals(BOM_MODULES, constraints.map { it.module }.toSet(), name)
            constraints.forEach { constraint ->
                assertEquals(version, constraint.requires, "$name ${constraint.module}")
                assertNull(constraint.strictly, "$name ${constraint.module}")
            }
        }
    }

    @Test
    fun `the graphics-desktop pom names the jvm artifact and imports the bom`() {
        val dependencies = DEPENDENCY_BLOCK
            .findAll(published.getOrThrow().poms.getValue(":graphics-desktop").getValue("maven"))
            .map { it.groupValues[1] }.toList()

        assertTrue(dependencies.any { "<artifactId>graphics-core-jvm</artifactId>" in it }, "$dependencies")
        assertTrue(
            dependencies.any { "<artifactId>graphics-bom</artifactId>" in it && "<scope>import</scope>" in it },
            "$dependencies",
        )
    }

    @Test
    fun `the js compile classpath of graphics-core lists the bom`() {
        val report = published.getOrThrow().jsCompileClasspath

        assertTrue("graphics-bom" in report, report)
    }

    // The lines a task printed, under its `> Task <path>` header, up to the next header. The nested build prints the
    // platform's line ends, and the headers are matched with "\n".
    private fun taskSection(output: String, taskPath: String): String =
        output.replace("\r\n", "\n").substringAfter("> Task $taskPath\n", missingDelimiterValue = "")
            .substringBefore("\n> Task ")

    private fun String.decapitalised(): String = replaceFirstChar(Char::lowercaseChar)

    private companion object {
        val PROJECTS = listOf(":graphics-core", ":graphics-desktop", ":graphics-bom")
        val EXPECTED_COUNTS = mapOf(":graphics-core" to 3, ":graphics-desktop" to 1, ":graphics-bom" to 1)
        //language=RegExp
        val METADATA_TASK = Regex("generateMetadataFileFor(\\w+)Publication")
        val BOM_MODULES = setOf("graphics-core", "graphics-core-jvm", "graphics-core-js", "graphics-desktop")
        val LOGGING_MODULES = setOf("kotlin-logging", "slf4j-api")
        // One <dependency> element of a POM, over several lines; group 1 is its content.
        //language=RegExp
        val DEPENDENCY_BLOCK = Regex("<dependency>(.*?)</dependency>", RegexOption.DOT_MATCHES_ALL)
        // The catalog's kotlin-floor; CompilerContractTest.FLOOR is the language level it gives.
        const val STDLIB_FLOOR = "2.2.0"
    }
}
