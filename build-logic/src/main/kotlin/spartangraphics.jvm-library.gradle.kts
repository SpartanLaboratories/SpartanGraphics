// Convention: a published Kotlin/JVM library module (java-library + Kotlin JVM).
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

plugins {
    `java-library` // the `api` configuration; infers org.gradle.jvm.version from the toolchain
    // No version on any plugin request in build-logic (see spartangraphics.kmp-library).
    id("org.jetbrains.kotlin.jvm")
    id("spartangraphics.publishing")
}

kotlin {
    guardPublicApi()
    jvmToolchain(SpartanBuild.JVM_LEVEL) // also sets the Java toolchain, which sets TargetJvmVersion
    compilerOptions {
        applyFloor(catalog.kotlinFloor())
        applyJvmShape() // KotlinJvmProjectExtension.compilerOptions is KotlinJvmCompilerOptions
    }
}

dependencies {
    api(platform(project(SpartanBuild.BOM_PROJECT_PATH))) // Gradle's documented alignment shape; no cycle
    // without it KGP would publish kotlin-stdlib at the compiler's version
    api(catalog.library("kotlin-stdlib-floor"))
    implementation(catalog.library("kotlin-logging"))
    implementation(catalog.library("slf4j-api"))

    testImplementation(kotlin("test"))
    testImplementation(platform(catalog.library("junit-bom")))
    testImplementation(catalog.library("junit-jupiter"))
    testRuntimeOnly(catalog.library("junit-platform-launcher")) // must be explicit on Gradle 9
    testImplementation(catalog.library("mockk"))
    testRuntimeOnly(catalog.library("logback-classic"))
}

configureTestSets()
tasks.withType<Test>().configureEach { useJUnitPlatform() }
