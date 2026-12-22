// Convention: publishing to Maven Central through vanniktech, shared by both library conventions and the BOM.
// Applies the coordinates, signing, POM and the platform for the module's KIND. Releasing happens from the merged
// default branch, outside this build; nothing here holds a credential.

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.graphics.build.DOKKA_HTML_PUBLICATION
import com.spartanlabs.graphics.build.configureDokka
//endregion

//region 2. Intended Function
import com.vanniktech.maven.publish.JavaPlatform
import com.vanniktech.maven.publish.JavadocJar
import com.vanniktech.maven.publish.KotlinJvm
import com.vanniktech.maven.publish.KotlinMultiplatform
import com.vanniktech.maven.publish.SourcesJar
//endregion

plugins {
    // By id, no version: the root plugins {} block loaded vanniktech. No Dokka here: the BOM applies this convention
    // too.
    id("com.vanniktech.maven.publish")
}

//region Coordinates, signing, POM
// group and version come from the root gradle.properties (assigned to every project before any script runs); the
// artifactId is the project name, which equals the folder. Read into locals so no lambda receiver shadows them.
val publicationGroup = group.toString()
val publicationArtifact = name
val publicationVersion = version.toString()

mavenPublishing {
    publishToMavenCentral() // Central Portal publishing; releases run outside this build (see the header)
    signAllPublications() // applies to publication tasks only; the keys are never in the build or in CI
    coordinates(publicationGroup, publicationArtifact, publicationVersion)

    pom {
        inceptionYear.set("2026")
        url.set("https://github.com/SpartanLaboratories/SpartanGraphics")
        licenses {
            license {
                name.set("The Apache License, Version 2.0")
                url.set("http://www.apache.org/licenses/LICENSE-2.0.txt")
                distribution.set("http://www.apache.org/licenses/LICENSE-2.0.txt")
            }
        }
        developers {
            developer {
                id.set("SpaSinghOut")
                name.set("Spartak Singh")
                url.set("https://github.com/SpaSinghOut")
            }
        }
        scm {
            url.set("https://github.com/SpartanLaboratories/SpartanGraphics/")
            connection.set("scm:git:git://github.com/SpartanLaboratories/SpartanGraphics.git")
            developerConnection.set("scm:git:ssh://git@github.com/SpartanLaboratories/SpartanGraphics.git")
        }
    }
}
//endregion

//region Platform by module kind
// The kind is pinned explicitly so a vanniktech upgrade, or a second Dokka plugin, cannot change the artifact shape
// silently. withPlugin fires immediately if the plugin is already applied and later if not, so plugin order is
// irrelevant. Dokka reaches only the two Kotlin kinds; the BOM never receives it.
pluginManager.withPlugin("org.jetbrains.kotlin.multiplatform") {
    logger.info("{}: publishing kind kotlin-multiplatform", path)
    configureDokka()
    mavenPublishing {
        configure(
            KotlinMultiplatform(
                javadocJar = JavadocJar.Dokka(DOKKA_HTML_PUBLICATION),
                sourcesJar = SourcesJar.Sources(),
            ),
        )
    }
}
pluginManager.withPlugin("org.jetbrains.kotlin.jvm") {
    logger.info("{}: publishing kind kotlin-jvm", path)
    configureDokka()
    mavenPublishing {
        configure(KotlinJvm(javadocJar = JavadocJar.Dokka(DOKKA_HTML_PUBLICATION), sourcesJar = SourcesJar.Sources()))
    }
}
pluginManager.withPlugin("java-platform") {
    logger.info("{}: publishing kind java-platform", path)
    mavenPublishing { configure(JavaPlatform()) } // pom packaging: no javadoc jar, no sources jar, no Dokka
}

// A project of no recognised kind would be auto-configured by vanniktech with whatever it detects. Fail instead:
// a new module kind adds a withPlugin branch above.
afterEvaluate {
    val kinds = listOf("org.jetbrains.kotlin.multiplatform", "org.jetbrains.kotlin.jvm", "java-platform")
    if (kinds.none(pluginManager::hasPlugin)) {
        throw GradleException(
            "$path applies spartangraphics.publishing but none of $kinds; add a withPlugin branch for its kind.",
        )
    }
}
//endregion
