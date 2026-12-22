package com.spartanlabs.graphics.build

import com.vanniktech.maven.publish.tasks.JavadocJar as JavadocJarTask
import org.gradle.api.DefaultTask
import org.gradle.api.GradleException
import org.gradle.api.Project
import org.gradle.api.provider.ListProperty
import org.gradle.api.provider.Property
import org.gradle.api.tasks.Input
import org.gradle.api.tasks.TaskAction
import org.gradle.kotlin.dsl.getByType
import org.gradle.kotlin.dsl.register
import org.gradle.kotlin.dsl.withType
import org.gradle.work.DisableCachingByDefault
import org.jetbrains.dokka.gradle.DokkaExtension
import org.jetbrains.dokka.gradle.engine.plugins.DokkaHtmlPluginParameters

/**
 * The Dokka task that holds a module's HTML site in a declared `@OutputDirectory`; the input of every javadoc jar.
 * The lifecycle task `dokkaGenerate` has no outputs and would give an empty jar.
 */
internal const val DOKKA_HTML_PUBLICATION = "dokkaGeneratePublicationHtml"

private const val SOURCE_LINK_ROOT_URL = "https://github.com/SpartanLaboratories/SpartanGraphics/blob/main"

/** The failure message of [VerifyDokkaSourceSets]; names the module, the likely cause and the repair. */
internal fun noDokkaSourceSetsMessage(modulePath: String): String =
    "Dokka has no source set to document in $modulePath, so its site and javadoc jar would be empty. This almost " +
        "always means Dokka could not load KotlinBasePlugin: a run that configures the build prints that warning, a " +
        "run that reuses a configuration cache entry does not. Keep the Kotlin, Dokka and vanniktech plugins in the " +
        "root build.gradle.kts plugins {} block with their versions from the catalog, and request them without a " +
        "version everywhere else."

/**
 * Fails the build when Dokka would document nothing because it registered no source set.
 *
 * Dokka itself only warns when it cannot load `KotlinBasePlugin` (the Kotlin plugin lives in another classloader) and
 * then renders an empty site; a module with no Kotlin source yet also renders nothing, so only the *configured*
 * source sets tell the two apart. On a run that reuses a configuration cache entry Dokka does not warn at all, and
 * this task is the only signal.
 *
 * @property documentedSourceSets names of the Dokka source sets that will be documented (not suppressed). Captured at
 *   configuration time so the task does not touch the project at execution time.
 * @property modulePath the owning project's path, used in the message.
 */
@DisableCachingByDefault(because = "Compares configured names only; there is nothing to cache.")
public abstract class VerifyDokkaSourceSets : DefaultTask() {
    @get:Input
    public abstract val documentedSourceSets: ListProperty<String>

    @get:Input
    public abstract val modulePath: Property<String>

    /**
     * Succeeds when [documentedSourceSets] is non-empty.
     *
     * @throws GradleException with [noDokkaSourceSetsMessage] when it is empty. This throw is the task's contract (the
     *   guard exists to fail the build), the one place the condition becomes an exception.
     */
    @TaskAction
    public fun verify() {
        val names = documentedSourceSets.get()
        if (names.isEmpty()) throw GradleException(noDokkaSourceSetsMessage(modulePath.get()))
        logger.info("Dokka documents {} in {}", names, modulePath.get())
    }
}

/**
 * Applies Dokka to a Kotlin library module and configures it: JDK level, source links, the module footer, the
 * `verifyDokkaSourceSets` guard and the `javadocJars` lifecycle task. Call it once per project, from
 * `withPlugin(<kotlin plugin>)`, never for the BOM.
 *
 * Dokka is requested by id with no version: the root `plugins {}` block loaded it, and the root script's `dokka {}`
 * block does not compile without that line, so the typed `DokkaExtension` lookup always sees that one copy.
 *
 * Wiring: `verifyDokkaSourceSets` is on `check` and runs ahead of `dokkaGenerateModuleHtml` (what the root aggregate
 * consumes) and `dokkaGeneratePublicationHtml` (what every javadoc jar consumes). `tasks.named` is used on purpose:
 * Dokka registers both tasks while its plugin applies, and a rename in a future Dokka should fail here, not silently
 * un-guard the module.
 *
 * @throws org.gradle.api.UnknownTaskException if a Dokka task renamed (a Dokka upgrade), or
 *   `org.gradle.api.UnknownDomainObjectException` if the Dokka extension is not the one this build compiled against.
 */
internal fun Project.configureDokka() {
    pluginManager.apply("org.jetbrains.dokka") // no version: the root plugins {} block loaded the plugin

    val dokka = extensions.getByType<DokkaExtension>()
    val repositoryRoot = isolated.rootProject.projectDirectory // Isolated-Projects-safe way to name the root

    dokka.dokkaSourceSets.configureEach {
        jdkVersion.set(SpartanBuild.JVM_LEVEL)
        sourceLink {
            // The repository root as the local directory: one block serves every source set of a KMP or JVM module.
            localDirectory.set(repositoryRoot)
            remoteUrl(SOURCE_LINK_ROOT_URL)
        }
    }
    // Module pages render with their OWN html configuration; the root block only styles the aggregate pages.
    dokka.pluginsConfiguration.withType<DokkaHtmlPluginParameters>().configureEach {
        footerMessage.set(SpartanBuild.DOKKA_FOOTER)
    }

    val owner = path // the project path; inside the task block, `path` would be the task's
    val verify = tasks.register<VerifyDokkaSourceSets>("verifyDokkaSourceSets") {
        group = "verification"
        description = "Fails when Dokka registered no source set for this module (empty site and javadoc jar)."
        documentedSourceSets.set(
            providers.provider { dokka.dokkaSourceSets.filterNot { it.suppress.get() }.map { it.name }.sorted() },
        )
        modulePath.set(owner)
    }
    tasks.named("check") { dependsOn(verify) }
    tasks.named("dokkaGenerateModuleHtml") { dependsOn(verify) }
    tasks.named(DOKKA_HTML_PUBLICATION) { dependsOn(verify) }

    tasks.register("javadocJars") {
        group = "documentation"
        description = "Builds every javadoc jar of this module from Dokka's HTML publication."
        // Lazy: vanniktech registers its javadoc-jar tasks later, when the publishing convention calls configure(...).
        dependsOn(tasks.withType<JavadocJarTask>())
    }
    logger.info(
        "Dokka configured for {}: source links to {}, footer '{}'",
        owner,
        SOURCE_LINK_ROOT_URL,
        SpartanBuild.DOKKA_FOOTER,
    )
}
