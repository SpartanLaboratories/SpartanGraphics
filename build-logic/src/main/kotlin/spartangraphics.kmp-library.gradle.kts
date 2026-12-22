// Convention: a published Kotlin Multiplatform library module (targets jvm and js/node).
// A module applies this id and declares only its POM text and its inter-module `api` edges.

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.graphics.build.SpartanBuild
import com.spartanlabs.graphics.build.applyFloor
import com.spartanlabs.graphics.build.applyJvmShape
import com.spartanlabs.graphics.build.catalog
import com.spartanlabs.graphics.build.configureTestSets
import com.spartanlabs.graphics.build.guardPublicApi
import com.spartanlabs.graphics.build.kotlinFloor
import com.spartanlabs.graphics.build.library
//endregion

//region 3. Utility / Catch-all
// 3.3 Third party
import org.gradle.api.attributes.java.TargetJvmVersion
//endregion

plugins {
    // No version on any plugin request in build-logic: the root build's plugins {} block loads these plugins once, with
    // versions from the catalog. A version here fails ("already on the classpath") or splits the classloader copy.
    id("org.jetbrains.kotlin.multiplatform")
    id("spartangraphics.publishing")
}

kotlin {
    //region Public-API guard, JDK and consumer floor
    guardPublicApi()
    jvmToolchain(SpartanBuild.JVM_LEVEL)
    // Extension level: covers every target and shared source set. The js klib ABI still follows the compiler (a web
    // consumer needs Kotlin 2.4); coreLibrariesVersion is NOT lowered because the web compilers reject an older stdlib.
    compilerOptions { applyFloor(catalog.kotlinFloor()) }
    //endregion

    //region Targets (default hierarchy template; no browser(), no wasmJs)
    jvm {
        compilerOptions { applyJvmShape() }
        // A KMP jvm publication declares no org.gradle.jvm.version. Declare it, so a consumer on an older JVM fails at
        // dependency resolution instead of with UnsupportedClassVersionError.
        attributes { attribute(TargetJvmVersion.TARGET_JVM_VERSION_ATTRIBUTE, SpartanBuild.JVM_LEVEL) }
    }
    js { nodejs() }
    //endregion

    //region Dependencies by source set
    sourceSets {
        // The web compilers reject a stdlib klib older than themselves, so the js stdlib follows the compiler.
        val webStdlib = "org.jetbrains.kotlin:kotlin-stdlib:$coreLibrariesVersion"

        named("commonMain") {
            dependencies {
                // Published in the root metadata variant and every target module: one version for the whole family.
                // project.dependencies.platform(...) replaces KotlinDependencyHandler.platform(), removed in Kotlin
                // 2.4.
                api(project.dependencies.platform(project.dependencies.project(SpartanBuild.BOM_PROJECT_PATH)))
                // published as `requires 2.2.0` in the jvm and metadata variants
                api(catalog.library("kotlin-stdlib-floor"))
                implementation(catalog.library("kotlin-logging"))
            }
        }
        named("jsMain") { dependencies { api(webStdlib) } }
        // kotlin-logging-jvm brings none
        named("jvmMain") { dependencies { implementation(catalog.library("slf4j-api")) } }
        named("commonTest") { dependencies { implementation(kotlin("test")) } }
        named("jvmTest") {
            dependencies {
                // lifts kotlin-test-junit5's 5.10.1 requests
                implementation(project.dependencies.platform(catalog.library("junit-bom")))
                implementation(catalog.library("junit-jupiter"))
                runtimeOnly(catalog.library("junit-platform-launcher")) // must be explicit on Gradle 9
                implementation(catalog.library("mockk"))
                runtimeOnly(catalog.library("logback-classic")) // the JVM test logging backend
            }
        }
    }
    //endregion
}

configureTestSets() // -PtestSet on jvmTest and jsNodeTest alike
tasks.withType<Test>().configureEach { useJUnitPlatform() } // kotlin-test then resolves to kotlin-test-junit5
