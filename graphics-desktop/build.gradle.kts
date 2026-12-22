plugins {
    id("spartangraphics.jvm-library")
}

dependencies {
    // Root coordinate of the KMP module: a composite consumer substitutes project names, never the
    // per-target artifacts (graphics-core-jvm), and Gradle selects the jvm variant by attributes.
    api(project(":graphics-core"))
}

mavenPublishing {
    pom {
        name.set("SpartanGraphics Desktop")
        description.set(
            "SpartanGraphics desktop backend for the JVM: window, input and OpenGL rendering on LWJGL."
        )
    }
}
