package com.spartanlabs.testing.integration.graphics.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.RealBuildWorkspace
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
 * Set: integration. Guards: how the project site is published. Only the deploy job of `pages.yml` can deploy, among the
 * jobs of every workflow; it runs for `main` alone, after the build job; a deployment never cancels another; and
 * `ci.yml` and `pages.yml` assemble the site with the same script.
 *
 * The tests depend on no YAML parser: the files of `.github/workflows/` are read by their indentation, two spaces a
 * level, without their comments.
 */
class PagesWorkflowTest {
    private val root: File by lazy { RealBuildWorkspace.repoRoot().getOrThrow() }

    // Each workflow's text by file name, without comments and blank lines.
    private val workflows: Map<String, String> by lazy {
        File(root, ".github/workflows").listFiles { file -> file.isFile }.orEmpty()
            .associate { it.name to withoutComments(it.readText()) }
    }
    private val pages: String by lazy { workflows.getValue("pages.yml") }

    @Test
    fun `only the deploy job can deploy`() {
        assertEquals(emptyList<String>(), permissionProblems(workflows))
    }

    @Test
    fun `the permission rule detects a scope on another job, in its ordinary spellings, and write-all`() {
        // Negative control of the rule: the first pair is right, the others each break it.
        val right = mapOf("ci.yml" to workflow(), "pages.yml" to workflow(deploy = DEPLOY_SCOPES))
        val scopesOnTheBuildJob = mapOf("ci.yml" to workflow(), "pages.yml" to workflow(build = DEPLOY_SCOPES))
        val scopesOnALaterJob = mapOf("ci.yml" to workflow(), "pages.yml" to workflow(later = DEPLOY_SCOPES))
        //language=yaml
        val tokenScope = "id-token: write"
        val scopeInAnotherWorkflow = right + ("ci.yml" to workflow(build = listOf(tokenScope)))
        //language=yaml
        val allScopes = "permissions: write-all\n"
        val writeAll = right + ("ci.yml" to allScopes + workflow())
        val otherSpellings = listOf(
            //language=yaml
            """pages: "write"""",
            //language=yaml
            "id-token: 'write'",
            //language=yaml
            "pages:   write",
            //language=yaml
            """"pages": write""",
            //language=yaml
            "'id-token' : write",
            //language=yaml
            """{ pages: "write", id-token: "write" }""",
        ).map { scope -> right + ("ci.yml" to workflow(build = listOf(scope))) }

        assertEquals(emptyList<String>(), permissionProblems(right))
        val otherHolders = listOf(scopesOnTheBuildJob, scopesOnALaterJob, scopeInAnotherWorkflow, writeAll)
        (otherHolders + otherSpellings).forEach { broken ->
            assertTrue(permissionProblems(broken).isNotEmpty(), "not detected: $broken")
        }
    }

    @Test
    fun `the pages workflow itself can only read`() {
        val block = pages.lines().dropWhile { it != "permissions:" }.drop(1).takeWhile { it.startsWith(" ") }
        //language=yaml
        val readOnly = "contents: read"

        assertEquals(listOf(readOnly), block.map(String::trim))
    }

    @Test
    fun `no deployment cancels another`() {
        val lines = pages.lines().map(String::trim)
        //language=yaml
        val noCancel = "cancel-in-progress: false"

        assertEquals(1, lines.count { it.startsWith("concurrency:") }, "pages.yml has one concurrency group")
        assertEquals(listOf(noCancel), lines.filter { "cancel-in-progress" in it })
    }

    @Test
    fun `the deploy job runs for main after the build job`() {
        assertEquals(emptyList<String>(), conditionProblems(pages))
    }

    @Test
    fun `the condition rule detects a condition that is not the deploy job's own`() {
        // Negative control of the rule: on a step, `if:` skips that step alone and the job still runs; on a later job,
        // it says nothing about the deploy job.
        assertEquals(emptyList<String>(), conditionProblems(deployment(onJob = listOf(NEEDS_BUILD, IF_MAIN))))
        listOf(
            deployment(onJob = listOf(NEEDS_BUILD), onStep = listOf(IF_MAIN)),
            deployment(onJob = listOf(IF_MAIN), onStep = listOf(NEEDS_BUILD)),
            deployment(onJob = emptyList(), onLaterJob = listOf(NEEDS_BUILD, IF_MAIN)),
        ).forEach { broken -> assertTrue(conditionProblems(broken).isNotEmpty(), "not detected: $broken") }
    }

    @Test
    fun `ci and the deployment assemble the site with the same script`() {
        //language=yaml
        val assembly = "run: bash .github/scripts/assemble-site.sh"

        listOf("ci.yml", "pages.yml").forEach { name ->
            assertTrue(
                assembly in workflows.getValue(name).lines().map(String::trim),
                "$name must run the assembly script",
            )
        }
    }

    // What breaks "only the deploy job of pages.yml can deploy" in [workflows], each workflow's text by file name.
    private fun permissionProblems(workflows: Map<String, String>): List<String> {
        val deployJob = jobBlock(workflows.getValue("pages.yml"), "deploy")
        val scopeProblems = DEPLOY_GRANTS.flatMap { (scope, grant) ->
            val holders = workflows.flatMap { (name, text) -> text.lines().filter(grant::containsMatchIn).map { name } }
            listOfNotNull(
                "write on '$scope' must be granted once, but is in $holders".takeIf { holders.size != 1 },
                "the deploy job of pages.yml lacks write on '$scope'".takeIf { deployJob.none(grant::containsMatchIn) },
            )
        }
        return scopeProblems + workflows.filterValues { "write-all" in it }.keys.map { "$it has write-all" }
    }

    // Which conditions of the deployment the deploy job of [workflow] lacks. The keys of a job are four spaces deep.
    private fun conditionProblems(workflow: String): List<String> {
        val deployJob = jobBlock(workflow, "deploy")
        return listOf(NEEDS_BUILD, IF_MAIN).filterNot { "    $it" in deployJob }.map { "the deploy job lacks '$it'" }
    }

    // The lines of a job: from its key to the next line indented two spaces or less.
    private fun jobBlock(workflow: String, job: String): List<String> =
        workflow.lines().dropWhile { it != "  $job:" }.drop(1).takeWhile { it.startsWith("   ") }

    // Whole-line comments, trailing " #" comments and blank lines removed.
    private fun withoutComments(text: String): String = text.lines()
        .map { it.substringBefore(" #").trimEnd() }
        .filterNot { it.isBlank() || it.trimStart().startsWith("#") }
        .joinToString("\n")

    // A made-up workflow with a build job, a deploy job and a later job, which hold the given scopes.
    private fun workflow(
        build: List<String> = emptyList(),
        deploy: List<String> = emptyList(),
        later: List<String> = emptyList(),
    ): String =
        (listOf("jobs:") + job("build", build) + job("deploy", deploy) + job("later", later)).joinToString("\n")

    private fun job(name: String, scopes: List<String>): List<String> =
        listOf("  $name:", "    permissions:") + scopes.map { "      $it" } + "    runs-on: ubuntu-latest"

    // A made-up workflow whose deploy job, that job's one step and the job after it hold the given lines.
    private fun deployment(
        onJob: List<String>,
        onStep: List<String> = emptyList(),
        onLaterJob: List<String> = emptyList(),
    ): String =
        (listOf("jobs:", "  deploy:") + onJob.map { "    $it" } +
            listOf("    steps:", "      - id: deployment") + onStep.map { "        $it" } +
            "  later:" + onLaterJob.map { "    $it" }).joinToString("\n")

    private companion object {
        // The two scopes a deployment to GitHub Pages needs.
        val DEPLOY_SCOPES = listOf(
            //language=yaml
            "pages: write",
            //language=yaml
            "id-token: write",
        )
        // The same two by their key, each with the pattern of what grants it: the whole key, then "write", either of
        // them in quotes or not, on a line of its own or inside braces.
        val DEPLOY_GRANTS = listOf("pages", "id-token").associateWith { key ->
            //language=RegExp
            Regex("""(?<![\w-])["']?$key["']?\s*:\s*["']?write\b""")
        }

        //language=yaml
        const val NEEDS_BUILD = "needs: build"
        //language=yaml
        const val IF_MAIN = "if: \${{ github.ref == 'refs/heads/main' }}"
    }
}
