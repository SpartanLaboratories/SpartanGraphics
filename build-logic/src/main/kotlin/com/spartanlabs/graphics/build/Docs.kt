package com.spartanlabs.graphics.build

//region 2. Intended Function
import com.vanniktech.maven.publish.tasks.JavadocJar as JavadocJarTask
import org.jetbrains.dokka.gradle.DokkaExtension
import org.jetbrains.dokka.gradle.engine.plugins.DokkaHtmlPluginParameters
//endregion

//region 3. Utility / Catch-all
// 3.3 Third party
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
//endregion

/**
 * The name of the Dokka task that renders a module's HTML site, from which every javadoc jar of the module is built.
 */
internal const val DOKKA_HTML_PUBLICATION = "dokkaGeneratePublicationHtml" // not dokkaGenerate: it has no outputs

// Source links lead to main, so those in a release's javadoc jar show the current source, not the released one.
private const val SOURCE_LINK_ROOT_URL = "https://github.com/SpartanLaboratories/SpartanGraphics/blob/main"

/**
 * The failure message of [VerifyDokkaSourceSets]; names the module, the likely cause and the repair.
 *
 * @param modulePath the Gradle path of the module, e.g. `:graphics-core`.
 * @return the message.
 */
internal fun noDokkaSourceSetsMessage(modulePath: String): String =
    "Dokka has no source set to document in $modulePath, so its site and javadoc jar would be empty. This almost " +
        "always means Dokka could not load KotlinBasePlugin: a run that configures the build prints that warning, a " +
        "run that reuses a configuration cache entry does not. Keep the Kotlin, Dokka and vanniktech plugins in the " +
        "root build.gradle.kts plugins {} block with their versions from the catalog, and request them without a " +
        "version everywhere else."

/**
 * Fails the build when Dokka has no source set to document in a module, so that its site and javadoc jar would be
 * empty. A module whose configured source sets hold no source yet passes.
 *
 * On a run that reuses a configuration cache entry this failure is the only signal: Dokka warns only while the build is
 * configured.
 */
@DisableCachingByDefault(because = "Compares configured names only; there is nothing to cache.")
public abstract class VerifyDokkaSourceSets : DefaultTask() {
    /** The names of the module's Dokka source sets that will be documented (not suppressed). */
    @get:Input
    public abstract val documentedSourceSets: ListProperty<String>

    /** The owning project's path, used in the message. */
    @get:Input
    public abstract val modulePath: Property<String>

    /**
     * Succeeds when [documentedSourceSets] is non-empty.
     *
     * @throws GradleException with [noDokkaSourceSetsMessage] when it is empty.
     */
    @TaskAction
    public fun verify() {
        val names = documentedSourceSets.get()
        if (names.isEmpty()) throw GradleException(noDokkaSourceSetsMessage(modulePath.get()))
        logger.info("Dokka documents {} in {}", names, modulePath.get())
    }
}

/**
 * Applies Dokka to a Kotlin library module and configures it: JDK level, source links, the theme (stylesheet, logo,
 * footer), the `verifyDokkaSourceSets` guard and the `javadocJars` lifecycle task. Call it once per project, from
 * `withPlugin(<kotlin plugin>)`, never for the BOM.
 *
 * `check`, `dokkaGenerateModuleHtml` (what the root aggregate consumes) and `dokkaGeneratePublicationHtml` (what every
 * javadoc jar consumes) depend on `verifyDokkaSourceSets`. A Dokka warning, such as a KDoc link to a name that does not
 * exist, fails both HTML tasks.
 *
 * @throws org.gradle.api.UnknownTaskException if one of those three tasks is not registered: `check`, which the Kotlin
 *   plugin brings, or one of the other two, which a Dokka upgrade may rename.
 * @throws org.gradle.api.UnknownDomainObjectException if the Dokka extension is not the one this build compiled
 *   against.
 */
internal fun Project.configureDokka() {
    // No version: the root plugins {} block loaded the plugin, the one copy the typed lookup below can see.
    pluginManager.apply("org.jetbrains.dokka")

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
    dokka.dokkaPublications.configureEach { failOnWarning.set(true) }
    // Module pages render with their OWN html configuration; the root block only styles the aggregate pages.
    dokka.pluginsConfiguration.withType<DokkaHtmlPluginParameters>().configureEach {
        customStyleSheets.from(repositoryRoot.file(SpartanBuild.DOKKA_STYLESHEET_PATH))
        customAssets.from(repositoryRoot.file(SpartanBuild.BRAND_LOGO_PATH))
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
    // tasks.named fails here when a Dokka upgrade renames a task; a lazy match would leave the module unguarded.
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
