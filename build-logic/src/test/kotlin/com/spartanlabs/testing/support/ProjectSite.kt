package com.spartanlabs.testing.support

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

/**
 * The project site as the sources of the repository under [root] publish it: the files of `website/` at the site's root
 * without the `README.md` there, those of `docs/brand/` under `assets/brand/`, and the API reference under `api/`.
 *
 * Immutable. The files are read on first use and the reference is not rendered: which of its pages exist follows from
 * the root script and the API dumps. A file that cannot be read throws [java.io.IOException] in the test that asked.
 *
 * @param root the repository's root.
 */
internal class ProjectSite(private val root: File) {
    /** The text of each `.html` file directly in `website/`, by file name, without carriage returns. */
    val pages: Map<String, String> by lazy {
        File(root, "website").listFiles { file -> file.isFile && file.extension == "html" }.orEmpty()
            .sortedBy { it.name }
            .associate { it.name to it.readText().replace("\r", "") }
    }

    /** The members of the root Dokka aggregate that have pages in the reference: those with a non-blank API dump. */
    val documentedModules: Set<String> by lazy {
        AGGREGATE_MEMBER.findAll(File(root, "build.gradle.kts").readText()).map { it.groupValues[1] }
            .filter { module ->
                File(root, "$module/api").listFiles { file -> file.isFile && file.extension == "api" }.orEmpty()
                    .any { it.readText().isNotBlank() }
            }
            .toSet()
    }

    /**
     * The targets of a page that lead nowhere: a local file the published site does not hold, or an id the page lacks.
     * Each `href` and `src`, and each `content` that starts with [ADDRESS], is read. An address on another site is not
     * looked at. On `404.html` a relative target is always dead: GitHub Pages serves that page at any depth.
     *
     * @param page the page's file name.
     * @param text the page's text.
     * @return the dead targets as the page writes them; empty when there is none.
     */
    fun deadLinks(page: String, text: String): List<String> {
        val ids = attributeValues(text, "id").toSet()
        val targets = attributeValues(text, "href") + attributeValues(text, "src") +
            attributeValues(text, "content").filter { it.startsWith(ADDRESS) }
        return targets.filterNot { leadsSomewhere(it, page, ids) }
    }

    private fun leadsSomewhere(target: String, page: String, ids: Set<String>): Boolean {
        val local = if (target.startsWith(ADDRESS)) SITE_ROOT + target.removePrefix(ADDRESS) else target
        val path = local.substringBefore('#').substringBefore('?')
        return when {
            isExternalAddress(local) -> true
            local.startsWith("#") -> local.removePrefix("#") in ids
            path.startsWith(SITE_ROOT) -> holds(path.removePrefix(SITE_ROOT))
            path.startsWith("/") -> false // on the same host, but outside this site's folder
            else -> page != NOT_FOUND_PAGE && holds(path)
        }
    }

    /**
     * Whether the published site has [path], with the exact case. A path that is empty or ends in `/` means its
     * `index.html`. Of the reference only its own index and the index of each of [documentedModules] are known to be
     * there; any other path under `api/` is not held.
     *
     * @param path a path under the site's root, without a leading `/`, a query or a fragment.
     * @return true when the site has it.
     */
    fun holds(path: String): Boolean {
        val file = if (path.isEmpty() || path.endsWith("/")) "${path}index.html" else path
        return when {
            // A path that climbs out of the site, and the README, which is not published.
            ".." in file.split('/') || file == "README.md" -> false
            file.startsWith(BRAND) -> isFileOfExactCase(File(root, "docs/brand"), file.removePrefix(BRAND))
            // The assembly fails when the reference has no index.
            file == "api/index.html" -> true
            file.startsWith("api/") -> documentedModules.any { file == "api/$it/index.html" }
            else -> isFileOfExactCase(File(root, "website"), file)
        }
    }

    // Each segment is looked up in its folder's listing: Windows ignores case when it opens a file, GitHub Pages does
    // not.
    private fun isFileOfExactCase(base: File, path: String): Boolean =
        path.split('/').fold<String, File?>(base) { folder, segment ->
            folder?.takeIf { segment in it.list().orEmpty() }?.resolve(segment)
        }?.isFile == true

    companion object {
        private const val SITE_ROOT = "/SpartanGraphics/"
        private const val BRAND = "assets/brand/"
        private const val NOT_FOUND_PAGE = "404.html"

        /** The site's address, with a `/` at its end. */
        const val ADDRESS = "https://spartanlaboratories.github.io$SITE_ROOT"

        // A line of the root script that adds a module to the Dokka aggregate; group 1 is the module.
        //language=RegExp
        private val AGGREGATE_MEMBER = Regex("""^\s*dokka\(project\(":([^"]+)"\)\)""", RegexOption.MULTILINE)
    }
}

/**
 * The value of each attribute called [name] in [text], in the order they occur. The name is read in any case and whole,
 * so `data-id` is no `id`; the value may stand in double quotes, in single quotes or in none. An attribute without a
 * value is not listed.
 *
 * @param text a page's text, or one of its tags.
 * @param name the attribute's name, for example `href`.
 * @return the values; empty when there is none.
 */
internal fun attributeValues(text: String, name: String): List<String> =
    // The name, not preceded by a word character or a hyphen, then "=" and a double-quoted, single-quoted or bare
    // value.
    //language=RegExp
    Regex("""(?<![\w-])${Regex.escape(name)}\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))""", RegexOption.IGNORE_CASE)
        .findAll(text).map { match -> match.groups.drop(1).firstNotNullOf { it?.value } }.toList()

/**
 * Each opening tag of the element called [name] in [text], from its `<` to its `>`, in the order they occur. The name
 * is read in any case and whole; a `>` inside a quoted value does not end the tag.
 *
 * @param text a page's text.
 * @param name the element's name, for example `meta`.
 * @return the tags; empty when there is none.
 */
internal fun openingTags(text: String, name: String): List<String> =
    // "<" and the name, not followed by a name character, then anything up to ">", a quoted value read whole.
    //language=RegExp
    Regex("""<${Regex.escape(name)}(?![\w-])(?:[^>"']|"[^"]*"|'[^']*')*>""", RegexOption.IGNORE_CASE)
        .findAll(text).map { it.value }.toList()

/**
 * Whether [target] can lead off the site: it has a scheme (`https:`, `mailto:`, `data:`) or starts with `//`, with or
 * without white space before it.
 *
 * @param target an address as a page or a stylesheet writes it.
 * @return true when it is external.
 */
internal fun isExternalAddress(target: String): Boolean =
    // A scheme is a letter, then letters, digits, "+", "." or "-", up to a ":".
    //language=RegExp
    Regex("""^\s*([a-zA-Z][a-zA-Z0-9+.-]*:|//)""").containsMatchIn(target)
