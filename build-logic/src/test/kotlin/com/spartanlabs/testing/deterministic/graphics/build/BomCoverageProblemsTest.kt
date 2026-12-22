package com.spartanlabs.testing.deterministic.graphics.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.graphics.build.bomCoverageProblems
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertTrue
import org.junit.jupiter.api.Test
//endregion

/**
 * Set: deterministic. Guards: `bomCoverageProblems`, the comparison of the module build scripts with the BOM's two
 * module lists that `verifyBomCoverage` reports.
 */
class BomCoverageProblemsTest {
    //language=kotlin
    private val kmpScript = """plugins { id("spartangraphics.kmp-library") }"""
    //language=kotlin
    private val jvmScript = """plugins { id("spartangraphics.jvm-library") }"""
    //language=kotlin
    private val bomScript = """plugins { `java-platform`; id("spartangraphics.publishing") }"""
    private val consistentScripts = mapOf("core" to kmpScript, "desktop" to jvmScript, "bom" to bomScript)

    @Test
    fun `consistent input has no problems`() {
        assertEquals(emptyList<String>(), bomCoverageProblems(consistentScripts, setOf("core"), setOf("desktop")))
    }

    @Test
    fun `a kmp module missing from the kmp list is reported once`() {
        val problems = bomCoverageProblems(consistentScripts, emptySet(), setOf("desktop"))

        assertEquals(1, problems.size, "problems: $problems")
        assertTrue("core" in problems.single(), problems.single())
        assertTrue("kmpModules" in problems.single(), problems.single())
    }

    @Test
    fun `a jvm module missing from the jvm list is reported once`() {
        val problems = bomCoverageProblems(consistentScripts, setOf("core"), emptySet())

        assertEquals(1, problems.size, "problems: $problems")
        assertTrue("desktop" in problems.single(), problems.single())
        assertTrue("jvmModules" in problems.single(), problems.single())
    }

    @Test
    fun `a listed module with no directory is reported once`() {
        val problems = bomCoverageProblems(consistentScripts, setOf("core", "ghost"), setOf("desktop"))

        assertEquals(1, problems.size, "problems: $problems")
        assertTrue("ghost" in problems.single(), problems.single())
        assertTrue("remove it or create the module" in problems.single(), problems.single())
    }

    @Test
    fun `a module listed under the wrong kind is reported once`() {
        val problems = bomCoverageProblems(consistentScripts, emptySet(), setOf("core", "desktop"))

        assertEquals(1, problems.size, "problems: $problems")
        assertTrue("core" in problems.single(), problems.single())
        assertTrue("move it to the other list" in problems.single(), problems.single())
    }

    @Test
    fun `a jvm module listed in the kmp list is reported once`() {
        val problems = bomCoverageProblems(consistentScripts, setOf("core", "desktop"), emptySet())

        assertEquals(1, problems.size, "problems: $problems")
        assertTrue("'desktop'" in problems.single(), problems.single())
        assertTrue("kmpModules" in problems.single(), problems.single())
        assertTrue("move it to the other list" in problems.single(), problems.single())
    }

    @Test
    fun `an unknown library convention id is reported with the new-kind repair`() {
        val scripts = consistentScripts + ("android" to """plugins { id("spartangraphics.android-library") }""")

        val problems = bomCoverageProblems(scripts, setOf("core"), setOf("desktop"))

        assertEquals(1, problems.size, "problems: $problems")
        assertTrue("'android'" in problems.single(), problems.single())
        assertTrue("teach VerifyBomCoverage the new module kind" in problems.single(), problems.single())
    }

    @Test
    fun `a listed module of an unknown kind is reported once`() {
        val scripts = consistentScripts + ("android" to """plugins { id("spartangraphics.android-library") }""")

        val problems = bomCoverageProblems(scripts, setOf("core", "android"), setOf("desktop"))

        assertEquals(1, problems.size, "problems: $problems")
        assertTrue("teach VerifyBomCoverage the new module kind" in problems.single(), problems.single())
    }

    @Test
    fun `a script that applies no library convention is ignored`() {
        assertEquals(emptyList<String>(), bomCoverageProblems(mapOf("bom" to bomScript), emptySet(), emptySet()))
    }

    @Test
    fun `convention ids match as whole tokens`() {
        // kmp-library-x is neither kmp-library nor a library id of its own, so the listed module applies no library
        // convention.
        val scripts = mapOf("core" to """plugins { id("spartangraphics.kmp-library-x") }""")

        val problems = bomCoverageProblems(scripts, setOf("core"), emptySet())

        assertEquals(1, problems.size, "problems: $problems")
        assertTrue("applies no library convention" in problems.single(), problems.single())
    }

    @Test
    fun `a convention id at the end of a longer id does not classify a script`() {
        val scripts = mapOf("extra" to """plugins { id("x.spartangraphics.kmp-library") }""")

        assertEquals(emptyList<String>(), bomCoverageProblems(scripts, emptySet(), emptySet()))
    }

    @Test
    fun `a module applying both library ids is reported once`() {
        val scripts = mapOf(
            "both" to """plugins { id("spartangraphics.kmp-library"); id("spartangraphics.jvm-library") }""",
        )

        val problems = bomCoverageProblems(scripts, setOf("both"), emptySet())

        assertEquals(1, problems.size, "problems: $problems")
        assertTrue("'both'" in problems.single(), problems.single())
        assertTrue("exactly one library convention" in problems.single(), problems.single())
    }

    @Test
    fun `an unlisted module applying both library ids is reported once`() {
        val scripts = mapOf(
            "both" to """plugins { id("spartangraphics.kmp-library"); id("spartangraphics.jvm-library") }""",
        )

        val problems = bomCoverageProblems(scripts, emptySet(), emptySet())

        assertEquals(1, problems.size, "problems: $problems")
        assertTrue("'both'" in problems.single(), problems.single())
        assertTrue("exactly one library convention" in problems.single(), problems.single())
    }

    @Test
    fun `a convention id inside a comment does not classify a script`() {
        //language=kotlin
        val script = """
            // Not a library: spartangraphics.jvm-library is applied by the modules, not here.
            /* spartangraphics.jvm-library */
            plugins { `java-platform` }
        """.trimIndent()

        assertEquals(emptyList<String>(), bomCoverageProblems(mapOf("bom" to script), emptySet(), emptySet()))
    }

    @Test
    fun `a block comment opener inside a line comment hides no code`() {
        //language=kotlin
        val script = """
            // Sources: see docs/* in the repository root.
            plugins { id("spartangraphics.jvm-library") }
            /* POM text below. */
        """.trimIndent()

        val problems = bomCoverageProblems(mapOf("extra" to script), emptySet(), emptySet())

        assertEquals(1, problems.size, "problems: $problems")
        assertTrue("extra" in problems.single(), problems.single())
        assertTrue("jvmModules" in problems.single(), problems.single())
    }

    @Test
    fun `a line comment opener inside a block comment hides no code`() {
        //language=kotlin
        val script = """
            /* POM text // note */
            plugins { id("spartangraphics.jvm-library") }
            /* end */
        """.trimIndent()

        val problems = bomCoverageProblems(mapOf("extra" to script), emptySet(), emptySet())

        assertEquals(1, problems.size, "problems: $problems")
        assertTrue("extra" in problems.single(), problems.single())
        assertTrue("jvmModules" in problems.single(), problems.single())
    }

    @Test
    fun `a url in a string hides no code`() {
        //language=kotlin
        val script = """val url = "https://example.org"; plugins { id("spartangraphics.jvm-library") }"""

        val problems = bomCoverageProblems(mapOf("extra" to script), emptySet(), emptySet())

        assertEquals(1, problems.size, "problems: $problems")
        assertTrue("extra" in problems.single(), problems.single())
        assertTrue("jvmModules" in problems.single(), problems.single())
    }

    @Test
    fun `problems come by module name, directory side first`() {
        // Neither input is in name order, so an order taken from the input fails too.
        val scripts = mapOf("zeta" to kmpScript, "beta" to kmpScript)

        val problems = bomCoverageProblems(scripts, setOf("yak", "ant"), emptySet())

        val names = problems.map { problem -> QUOTED_NAME.find(problem)?.groupValues?.get(1) }
        assertEquals(listOf("beta", "zeta", "ant", "yak"), names, "problems: $problems")
    }

    private companion object {
        //language=RegExp
        val QUOTED_NAME = Regex("""'([^']+)'""")
    }
}
