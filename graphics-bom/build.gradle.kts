// graphics-bom: the bill of materials of the family, a java-platform with no code. It keeps every artifact of this
// repository on one version in a consumer's dependency graph.

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.graphics.build.VerifyBomCoverage
//endregion

plugins {
    // Constraints only. allowDependencies() is deliberately not called, so a dependency added here by
    // mistake fails at configuration instead of publishing.
    `java-platform`
    // vanniktech publishing; for a java-platform project it selects JavaPlatform(): pom packaging, no
    // javadoc jar, no sources jar, no Dokka, no Kotlin plugin and so no ABI task.
    id("spartangraphics.publishing")
}

// Every artifact this repository publishes, by module kind, and nothing else (no tests, samples or tooling).
// Adding a module to settings.gradle.kts means adding it to one of these lists; verifyBomCoverage (below)
// fails `check` when a list and the module scripts on disk disagree.
val kmpModules = listOf("graphics-core") // publications: <name> (root), <name>-jvm, <name>-js
val jvmModules = listOf("graphics-desktop") // publication: <name>

// The BOM project's own group and version. gradle.properties assigns the same values to every project, so
// they equal each module's. Read here, not inside a block, where `group` and `name` mean something else.
val bomGroup = group.toString()
val bomVersion = version.toString()

dependencies {
    constraints {
        kmpModules.forEach { module ->
            // A project constraint publishes the ROOT coordinate only: Kotlin's per-target publications are
            // children of the root component. This line is what Gradle consumers align on.
            api(project(":$module"))
            // The per-target publications need string constraints. Maven consumers, and the POMs Gradle writes
            // for JVM modules, name <module>-jvm; <module>-js serves a Gradle consumer that skips the root.
            // A new target (for example wasmJs, which publishes <module>-wasm-js) needs its own line here;
            // BomCoverageGuardTest (target completeness) fails until it is added.
            api("$bomGroup:$module-jvm:$bomVersion")
            api("$bomGroup:$module-js:$bomVersion")
        }
        jvmModules.forEach { module -> api(project(":$module")) }
    }
}

mavenPublishing {
    pom {
        name.set("SpartanGraphics BOM")
        description.set("Bill of materials that keeps every SpartanGraphics artifact on one version.")
    }
}

val verifyBomCoverage = tasks.register<VerifyBomCoverage>("verifyBomCoverage") {
    group = "verification"
    description = "Fails when a library module on disk is missing from the BOM lists, or listed but absent."
    // File text only: no access to another project's state, so the task is configuration-cache and
    // Isolated-Projects safe.
    moduleScripts.from(fileTree(isolated.rootProject.projectDirectory) { include("*/build.gradle.kts") })
    kotlinMultiplatformModules.set(kmpModules)
    kotlinJvmModules.set(jvmModules)
}

tasks.named("check") { dependsOn(verifyBomCoverage) }
