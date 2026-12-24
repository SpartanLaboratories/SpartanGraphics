# Project website

The source of the project site at <https://spartanlaboratories.github.io/SpartanGraphics/>: a static landing page with
no build step and no site generator. The files are published as they are, with three additions: the logo under
`assets/brand/`, the API reference under `api/`, and an empty `.nojekyll`, which tells GitHub Pages to serve every file
as it is. This README is not published.

| File | What it is |
| --- | --- |
| `index.html` | The landing page: the header with the logo, the navigation and the theme button; what the library is and the state it is in; the CI badge; a card per module with its planned coordinates; the link to the API reference; the footer. |
| `assets/styles.css`, `assets/site.js` | The stylesheet and the script (the theme button, the menu button). They are taken from SpartanLabsBuildFramework's site, so that the organization's sites look alike. They also hold what this page does not use, such as tables, tabs and code samples with a copy button, kept so that the two copies can be compared. A change here reaches no other site. |
| `assets/favicon.svg` | The browser tab's icon, this project's own: a square and a circle, for a 2D graphics library. |
| `assets/brand/` | Not in this folder: when the site is assembled, the logo is copied from [`docs/brand/`](../docs/brand/). That folder is its one home, shared with the API reference's theme. |
| `404.html` | The page for a missing address. Its paths are absolute (`/SpartanGraphics/...`), because GitHub Pages serves it at any depth. |
| `robots.txt`, `sitemap.xml` | Hints for search engines. |

How the site is assembled and published, and what to do when that fails, is in the contributing guide's
[Project site](../CONTRIBUTING.md#project-site).

## What on the page will go out of date

The page carries no version number. This is what does go out of date:

- **With the first public declaration:** the note in the section "API reference" that the reference is still empty, and
  "the modules hold no Kotlin source yet" in the lede.
- **With each stage of the roadmap that lands:** the lede's sentence on what is coming. It follows the status paragraph
  of the root [`README.md`](../README.md): the two change together.
- **With the first release:** the pre-release wording, which is in the `description` and `og:description` metas, the
  eyebrow, the rest of the lede and the lede of "Modules".

This finds them all:

```sh
grep -n -i "pre-release\|planned\|published\|still empty\|no kotlin source\|phase 1" website/index.html
```

## Its checks

The commands are in the contributing guide's [Test sets](../CONTRIBUTING.md#test-sets).

- `ProjectSiteLinksTest` (integration) fails when a local link, on a page or in `robots.txt` or `sitemap.xml`, leads to
  nothing on the site.
- `ProjectSitePagesTest` (nonfunctional) fails when a page misses an accessibility basic, or when a page or a stylesheet
  loads a script or a style from another site.
- `PagesWorkflowTest` (integration) fails when a job other than the deploy job can deploy, when a deployment can cancel
  another, or when a workflow stops running the assembly script.

No test runs `site.js`. After a change to the page, the stylesheet or the script, look at the page:

- At a phone's width the menu button opens and closes the menu, and its `aria-expanded` follows.
- The theme button switches the theme, and a reload keeps it.

## Looking at it locally

From the repository root, render the reference, assemble the site, then serve `build/site` with any static file server:

```sh
./gradlew :dokkaGeneratePublicationHtml
bash .github/scripts/assemble-site.sh
python -m http.server 8000 --directory build/site
```

On Windows run the script from Git Bash. `404.html` shows without styles locally, because its absolute paths name the
published site's folder.
