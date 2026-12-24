package com.spartanlabs.testing.nonfunctional.graphics.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.graphics.build.SpartanBuild
import com.spartanlabs.testing.support.ProjectSite
import com.spartanlabs.testing.support.RealBuildWorkspace
import com.spartanlabs.testing.support.attributeValues
import com.spartanlabs.testing.support.isExternalAddress
import com.spartanlabs.testing.support.openingTags
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertTrue
import org.junit.jupiter.api.Test
//endregion

/**
 * Set: nonfunctional. Guards: the accessibility basics of the project site's hand-written pages, the `.html` files of
 * `website/` (language, title, one main element and one first-level heading, a viewport that leaves zoom on, an `alt`
 * for every image, a name for every button, `aria-controls` that names an element of the page), and that neither they
 * nor the site's two stylesheets, the pages' own and the API reference's, load a script, a style or an embedded
 * document from another site. A link or an image may lead to one.
 *
 * The tests depend on no HTML or CSS parser: the files are read by regular expressions. The pages Dokka generates are
 * not read.
 */
class ProjectSitePagesTest {
    private val root: File by lazy { RealBuildWorkspace.repoRoot().getOrThrow() }
    private val pages: Map<String, String> by lazy {
        ProjectSite(root).pages.also { pages ->
            assertTrue(pages.keys.containsAll(listOf("index.html", "404.html")), "website/ holds ${pages.keys}")
        }
    }

    //region structure
    @Test
    fun `every page has a language, a title, one main, one h1 and a viewport that leaves zoom on`() {
        assertNoProblems(::structureProblems)
    }

    @Test
    fun `the structure check detects each missing basic`() {
        assertDetected(
            ::structureProblems,
            """ lang="en"""" to "",
            """ lang="en"""" to """ lang=" """",
            "<title>Made up</title>" to "", // the svg elements keep theirs
            "<title>Made up</title>" to "<title> </title>",
            "<main>" to "<div>",
            "<main>" to "<main><main>",
            "<h1>Heading</h1>" to "",
            "<h1>Heading</h1>" to "<h1>Heading</h1><h1>Another</h1>",
            """<meta name="viewport"""" to """<meta name="other"""",
            "</head>" to """<meta name="viewport" content="width=device-width"></head>""",
            "width=device-width" to "width=1024",
            "initial-scale=1" to "user-scalable=no",
            "initial-scale=1" to "user-scalable=0",
            "initial-scale=1" to "maximum-scale=1.5",
        )
        // A maximum scale of 2 leaves enough zoom.
        assertEquals(emptyList<String>(), structureProblems(PAGE.replace("initial-scale=1", "maximum-scale=2")))
    }

    private fun structureProblems(page: String): List<String> {
        val language = openingTags(page, "html").flatMap { attributeValues(it, "lang") }
        val title = TITLE.find(page.replace(SVG, ""))?.groupValues?.get(1) // an svg may hold a <title> of its own
        val viewports = openingTags(page, "meta")
            .filter { tag -> attributeValues(tag, "name").any { it.equals("viewport", ignoreCase = true) } }
            .flatMap { attributeValues(it, "content") }
            .map { it.lowercase().replace(" ", "").split(',') }
        return listOfNotNull(
            "<html> has no lang".takeIf { language.none(String::isNotBlank) },
            "no title".takeIf { title.isNullOrBlank() },
            "not exactly one <main>".takeIf { openingTags(page, "main").size != 1 },
            "not exactly one <h1>".takeIf { openingTags(page, "h1").size != 1 },
            "not one viewport of the device's width that leaves zoom on: $viewports"
                .takeIf { viewports.singleOrNull()?.let(::isZoomable) != true },
        )
    }

    // The settings of a viewport meta: the device's width, and nothing that stops a reader from enlarging the page. A
    // maximum-scale that is not a number counts as 0, so the viewport fails.
    private fun isZoomable(viewport: List<String>): Boolean {
        val maximum = viewport.firstOrNull { it.startsWith(MAXIMUM_SCALE) }?.removePrefix(MAXIMUM_SCALE)
        return "width=device-width" in viewport &&
            viewport.none { it == "user-scalable=no" || it == "user-scalable=0" } &&
            (maximum == null || (maximum.toDoubleOrNull() ?: 0.0) >= SMALLEST_MAXIMUM_SCALE)
    }
    //endregion

    //region names
    @Test
    fun `every image has an alt, every button a name and every aria-controls its element`() {
        assertNoProblems(::nameProblems)
    }

    @Test
    fun `the name check detects each missing name`() {
        assertDetected(
            ::nameProblems,
            """ alt=""""" to "",
            """ aria-label="Menu"""" to "",
            """ aria-label="Menu"""" to """ aria-label=" """",
            "<b>Theme</b>" to "<b> </b>",
            """id="nav"""" to """id="other"""",
        )
    }

    private fun nameProblems(page: String): List<String> {
        val ids = attributeValues(page, "id").toSet()
        val images = openingTags(page, "img").filter { attributeValues(it, "alt").isEmpty() }
        val buttons = BUTTON.findAll(page).filter { button ->
            val (tag, content) = button.destructured
            attributeValues(tag, "aria-label").none(String::isNotBlank) &&
                content.replace(SVG, "").replace(TAG, "").isBlank()
        }
        val controls = attributeValues(page, "aria-controls").filterNot { it in ids }
        return images.map { "an image without alt: $it" } +
            buttons.map { "a button without a name: ${it.value}" } +
            controls.map { "aria-controls names $it, which is not on the page" }
    }
    //endregion

    //region other sites
    @Test
    fun `no page loads code, a style or a document from another site`() {
        assertNoProblems(::externalLoads)
    }

    @Test
    fun `no stylesheet loads anything from another site`() {
        listOf("website/assets/styles.css", SpartanBuild.DOKKA_STYLESHEET_PATH).forEach { path ->
            assertEquals(emptyList<String>(), externalStyleLoads(File(root, path).readText()), path)
        }
    }

    @Test
    fun `the check of other sites detects each kind of load`() {
        val elsewhere = "https://example.org/x"
        assertDetected(
            ::externalLoads,
            """src="site.js"""" to """src="$elsewhere"""",
            """src="site.js"""" to """src="//example.org/x"""",
            """href="styles.css"""" to """href="$elsewhere"""",
            "</main>" to """<link rel="preload" href="$elsewhere"></main>""",
            "</main>" to """<link rel="modulepreload" href="$elsewhere"></main>""",
            "</main>" to """<link rel="import" href="$elsewhere"></main>""",
            "</main>" to """<iframe src="$elsewhere"></iframe></main>""",
            "</main>" to """<frame src="$elsewhere"></main>""",
            "</main>" to """<object data="$elsewhere"></object></main>""",
            "</main>" to """<embed src="$elsewhere"></main>""",
            "</main>" to """<base href="$elsewhere"></main>""",
            "color: red" to "background: url($elsewhere)",
            "color: red" to "} @import '$elsewhere'; p {",
            "margin: 0" to "background: url('$elsewhere')",
        )
        // A link, an image and a data: address in a style may be there.
        //language=HTML
        val allowed = """<a href="$elsewhere">x</a><img src="$elsewhere" alt=""><p style="$DATA_STYLE">x</p>"""
        assertEquals(emptyList<String>(), externalLoads(allowed))
    }

    private fun externalLoads(page: String): List<String> {
        val scripts = openingTags(page, "script").flatMap { attributeValues(it, "src") }
        val links = openingTags(page, "link")
            .filter { tag -> attributeValues(tag, "rel").flatMap { it.lowercase().split(' ') }.any(LOADING::contains) }
            .flatMap { attributeValues(it, "href") }
        val embedded = EMBEDDING.flatMap { (element, attribute) ->
            openingTags(page, element).flatMap { attributeValues(it, attribute) }
        }
        val styles = STYLE.findAll(page).map { it.groupValues[1] }.toList() + attributeValues(page, "style")
        return (scripts + links + embedded).filter(::isExternalAddress) + styles.flatMap(::externalStyleLoads)
    }

    // The external addresses a style loads, by an @import or a url(...); a data: address holds its content itself.
    private fun externalStyleLoads(css: String): List<String> =
        (IMPORT.findAll(css) + URL.findAll(css)).map { it.groupValues[1] }
            .filter { isExternalAddress(it) && !it.startsWith("data:", ignoreCase = true) }
            .toList()
    //endregion

    private fun assertNoProblems(problems: (String) -> List<String>) =
        pages.forEach { (name, text) -> assertEquals(emptyList<String>(), problems(text), name) }

    // Negative control: the made-up page has no problem, and each change of it, a text and its replacement, has one.
    private fun assertDetected(problems: (String) -> List<String>, vararg changes: Pair<String, String>) {
        assertEquals(emptyList<String>(), problems(PAGE), "the unchanged page")
        changes.forEach { (text, replacement) ->
            assertTrue(problems(PAGE.replace(text, replacement)).isNotEmpty(), "not detected: $text -> $replacement")
        }
    }

    private companion object {
        const val MAXIMUM_SCALE = "maximum-scale="
        // WCAG 2.2, success criterion 1.4.4: text can be enlarged to 200%.
        const val SMALLEST_MAXIMUM_SCALE = 2.0

        // The `rel` values of a <link> that loads what the page runs or is styled by.
        val LOADING = setOf("stylesheet", "preload", "modulepreload", "import")
        // Each element that embeds a document or moves the page's base address, with the attribute that names it.
        val EMBEDDING =
            listOf("iframe" to "src", "frame" to "src", "object" to "data", "embed" to "src", "base" to "href")

        const val DATA_STYLE = "background: url(data:image/png;base64,AAAA)"

        //language=HTML
        const val PAGE = """<!doctype html>
            <html lang="en">
            <head>
            <meta name="viewport" content="width=device-width, initial-scale=1">
            <title>Made up</title>
            <link rel="stylesheet" href="styles.css">
            <style>p { color: red }</style>
            </head>
            <body>
            <button aria-label="Menu" aria-controls="nav"><svg><title>x</title></svg></button>
            <button><svg><title>x</title></svg><b>Theme</b></button>
            <main><h1>Heading</h1><nav id="nav"></nav><img src="logo.png" alt=""><p style="margin: 0">x</p></main>
            <script src="site.js"></script>
            </body>
            </html>"""

        // A <title> element; group 1 is its text.
        //language=RegExp
        val TITLE = Regex("""(?is)<title\b[^>]*>(.*?)</title>""")
        // A button; group 1 is its opening tag, a quoted value read whole, and group 2 its content.
        //language=RegExp
        val BUTTON = Regex("""(?is)(<button\b(?:[^>"']|"[^"]*"|'[^']*')*>)(.*?)</button\s*>""")
        //language=RegExp
        val SVG = Regex("""(?is)<svg\b.*?</svg\s*>""")
        //language=RegExp
        val TAG = Regex("""<[^>]*>""")
        // The content of a <style> element; group 1.
        //language=RegExp
        val STYLE = Regex("""(?is)<style\b[^>]*>(.*?)</style\s*>""")
        // An @import; group 1 is its address, quoted or in url(...).
        //language=RegExp
        val IMPORT = Regex("""(?i)@import\s*(?:url\(\s*)?["']?\s*([^"')\s;]+)""")
        // A url(...), not a longer name that ends in it; group 1 is the address, quoted or not.
        //language=RegExp
        val URL = Regex("""(?i)(?<![\w-])url\(\s*["']?\s*([^"')\s]*)""")
    }
}
