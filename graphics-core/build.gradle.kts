// graphics-core: the renderer-independent graphics model and the backend contracts. The base of the family: it depends
// on no other library module, and every backend module builds on it.

plugins {
    id("spartangraphics.kmp-library")
}

mavenPublishing {
    pom {
        name.set("SpartanGraphics Core")
        description.set(
            "SpartanGraphics core: the renderer-independent graphics model and the backend contracts. " +
                "Kotlin Multiplatform, for the JVM and JS targets."
        )
    }
}
