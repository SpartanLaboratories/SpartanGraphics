package com.spartanlabs.testing.integration.graphics.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.ProjectSite
import com.spartanlabs.testing.support.RealBuildWorkspace
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertFalse
import org.junit.jupiter.api.Assertions.assertTrue
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.io.TempDir
//endregion

/**
 * Set: integration. Guards: the project site's local links. Every link and source on the pages of `website/`, and every
 * address of the site in `robots.txt` and `sitemap.xml`, leads to something the published site holds: a file of
 * `website/` or `docs/brand/` in its exact case, the API reference, or the reference's pages of a module whose API dump
 * records a declaration.
 *
 * The sources are read; nothing is rendered or assembled.
 */
class ProjectSiteLinksTest {
    @TempDir
    lateinit var tempDir: File

    private val root: File by lazy { RealBuildWorkspace.repoRoot().getOrThrow() }
    private val site: ProjectSite by lazy { ProjectSite(root) }

    @Test
    fun `the site has its two pages and no page has a dead link`() {
        assertTrue(site.pages.keys.containsAll(listOf("index.html", "404.html")), "website/ holds ${site.pages.keys}")

        site.pages.forEach { (name, text) ->
            assertEquals(emptyList<String>(), site.deadLinks(name, text), "$name links to nothing on the site")
        }
    }

    @Test
    fun `every address in robots txt and the sitemap is on the site`() {
        val texts = listOf("robots.txt", "sitemap.xml").map { File(root, "website/$it").readText() }
        val addresses = texts.flatMap(::hostAddresses)

        // robots.txt names one address and sitemap.xml two: with fewer than three, one is gone or was not read.
        assertTrue(addresses.size >= 3, "robots.txt and sitemap.xml name only $addresses")
        assertEquals(emptyList<String>(), texts.flatMap(::addressProblems))
    }

    @Test
    fun `the address check detects an address outside the site and one the site does not hold`() {
        // Negative control of the check, on made-up text.
        val outside = "https://spartanlaboratories.github.io/AnotherSite/sitemap.xml"
        val missing = "${ProjectSite.ADDRESS}missing/"

        assertEquals(listOf("$outside is outside the site"), addressProblems("Sitemap: $outside\n"))
        assertEquals(listOf("$missing is not on the site"), addressProblems("<loc>$missing</loc>"))
        assertEquals(emptyList<String>(), addressProblems("<loc>${ProjectSite.ADDRESS}api/</loc>"))
    }

    @Test
    fun `the link check detects dead links and leaves good ones alone`() {
        // Negative control of the rules, on a made-up page.
        val dead = listOf(
            "missing.html",
            "#nowhere",
            "/elsewhere",
            "api/no-such-module/",
            "README.md",
            "../LICENSE",
            "Assets/styles.css", // the folder is assets/
            "assets", // a folder, named without its closing slash
            "assets/brand/missing.png",
            "/SpartanGraphics/missing.html",
            "${ProjectSite.ADDRESS}missing.html",
        )
        val good = listOf(
            "#here",
            "https://example.org/",
            "api/",
            "assets/styles.css?v=1#x",
            "assets/brand/spartan-laboratories-logo.png",
            "/SpartanGraphics/#x",
        )
        val links = (dead + good).joinToString("\n") {
            //language=HTML
            """<a href="$it">link</a>"""
        }
        //language=HTML
        val page = """<main id="here">$links</main>"""
        //language=HTML
        val relativeLink = """<a href="index.html">home</a>"""

        assertEquals(dead, site.deadLinks("made-up.html", page))
        assertEquals(listOf("index.html"), site.deadLinks("404.html", relativeLink))
        assertEquals(emptyList<String>(), site.deadLinks("made-up.html", relativeLink))
    }

    @Test
    fun `the link check reads the sources and the addresses of a page's metas too`() {
        // Negative control of the attributes read beside href.
        val gone = "${ProjectSite.ADDRESS}gone.html"
        //language=HTML
        val page = """<img src="missing.png"><meta content="$gone">"""

        assertEquals(listOf("missing.png", gone), site.deadLinks("made-up.html", page))
    }

    @Test
    fun `only a module whose dump records a declaration has pages in the reference`() {
        // Negative control of the module rule: one member of the aggregate has a declaration, the other has none.
        File(tempDir, "build.gradle.kts").writeText(
            //language=kotlin
            """
            dependencies {
                dokka(project(":declaring"))
                dokka(project(":blank"))
            }
            """.trimIndent(),
        )
        writeDump("declaring", "public final class Probe {\n}\n")
        writeDump("blank", "\n")
        val madeUp = ProjectSite(tempDir)

        assertEquals(setOf("declaring"), madeUp.documentedModules)
        assertTrue(madeUp.holds("api/declaring/"), "a module with a declaration has pages")
        assertFalse(madeUp.holds("api/declaring/other.html"), "only the index of a module is known to be there")
        assertFalse(madeUp.holds("api/blank/"), "a module with a blank dump has no pages")
    }

    // The addresses on the host of the organization's sites that [text] names and that are not on this site.
    private fun addressProblems(text: String): List<String> = hostAddresses(text).mapNotNull { address ->
        when {
            !address.startsWith(ProjectSite.ADDRESS) -> "$address is outside the site"
            !site.holds(address.removePrefix(ProjectSite.ADDRESS)) -> "$address is not on the site"
            else -> null
        }
    }

    private fun hostAddresses(text: String): List<String> = HOST_ADDRESS.findAll(text).map { it.value }.toList()

    private fun writeDump(module: String, text: String) {
        val dump = File(tempDir, "$module/api/$module.api")
        dump.parentFile.mkdirs()
        dump.writeText(text)
    }

    private companion object {
        // An address on the host of the organization's sites, up to white space, a quote or the "<" of a closing tag.
        //language=RegExp
        val HOST_ADDRESS = Regex("""https://spartanlaboratories\.github\.io/[^\s"<]*""")
    }
}
