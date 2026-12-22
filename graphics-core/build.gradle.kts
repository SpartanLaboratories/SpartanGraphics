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
