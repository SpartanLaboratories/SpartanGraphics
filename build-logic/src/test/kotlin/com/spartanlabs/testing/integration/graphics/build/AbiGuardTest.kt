package com.spartanlabs.testing.integration.graphics.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.RealBuildWorkspace
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import org.gradle.testkit.runner.BuildResult
import org.gradle.testkit.runner.TaskOutcome
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertFalse
import org.junit.jupiter.api.Assertions.assertTrue
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.TestInstance
//endregion

/**
 * Set: integration. Guards: the ABI validation of both library modules: `check` reaches `checkKotlinAbi` in each and
 * none in the BOM, the committed empty dumps pass and are what `updateKotlinAbi` writes, a missing dump or an
 * unrecorded public declaration fails, update and check run in one invocation, line endings do not matter but an extra
 * trailing newline does, and no run sets up Node. Also that `check` reaches the BOM coverage guard and the Dokka guard
 * of both library modules.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class AbiGuardTest {
    private val workspace get() = RealBuildWorkspace.shared

    private class DumpRuns(
        val unrecorded: BuildResult,
        val updateAndCheck: BuildResult,
        val dumpAfterUpdate: String,
        val crlfDump: BuildResult,
        val extraNewline: BuildResult,
    )

    private val checkDryRun by lazy { runCatching { workspace.build("check", "--dry-run") } }

    /** The committed core dumps as found before one update-and-check run and as that run leaves them. */
    private class CommittedDumps(val result: BuildResult, val before: List<String>, val after: List<String>)

    private val committedDumps by lazy {
        runCatching {
            workspace.mutating {
                val before = CORE_DUMPS.map { read(it) }
                val result = build(":graphics-core:updateKotlinAbi", ":graphics-core:checkKotlinAbi")
                CommittedDumps(result, before, CORE_DUMPS.map { read(it) })
            }
        }
    }

    private val missingDumps by lazy {
        runCatching {
            workspace.mutating {
                delete(DESKTOP_DUMP)
                delete(CORE_KLIB_DUMP)
                buildAndFail(":graphics-desktop:checkKotlinAbi", ":graphics-core:checkKotlinAbi", "--continue")
            }
        }
    }

    private val dumpRuns by lazy {
        runCatching {
            workspace.mutating {
                write("graphics-desktop/src/main/kotlin/Probe.kt", "public class Probe\n")
                val unrecorded = buildAndFail(":graphics-desktop:checkKotlinAbi")
                // One invocation: proves checkKotlinAbi is ordered after updateKotlinAbi.
                val updateAndCheck = build(":graphics-desktop:updateKotlinAbi", ":graphics-desktop:checkKotlinAbi")
                val dump = read(DESKTOP_DUMP)
                write(DESKTOP_DUMP, dump.replace("\n", "\r\n"))
                val crlfDump = build(":graphics-desktop:checkKotlinAbi")
                append(DESKTOP_DUMP, "\n")
                val extraNewline = buildAndFail(":graphics-desktop:checkKotlinAbi")
                DumpRuns(unrecorded, updateAndCheck, dump, crlfDump, extraNewline)
            }
        }
    }

    @Test
    fun `check lists the abi check of both library modules and none for the bom`() {
        val output = checkDryRun.getOrThrow().output

        assertTrue(":graphics-core:checkKotlinAbi" in output, output)
        assertTrue(":graphics-desktop:checkKotlinAbi" in output, output)
        assertFalse(
            output.lines().any { ":graphics-bom:" in it && "abi" in it.lowercase() },
            "the BOM must have no ABI task: $output",
        )
        assertFalse(output.lines().any { it.startsWith(":checkKotlinAbi") }, "the root must have no ABI task: $output")
    }

    @Test
    fun `check lists the bom coverage guard and the dokka guard of both library modules`() {
        val output = checkDryRun.getOrThrow().output

        listOf(
            ":graphics-bom:verifyBomCoverage",
            ":graphics-core:verifyDokkaSourceSets",
            ":graphics-desktop:verifyDokkaSourceSets",
        ).forEach { path -> assertTrue(path in output, "$path is missing: $output") }
    }

    @Test
    fun `committed empty dumps are what update writes and check accepts`() {
        val dumps = committedDumps.getOrThrow()

        listOf(":graphics-core:updateKotlinAbi", ":graphics-core:checkKotlinAbi").forEach { path ->
            assertTrue(dumps.result.task(path)?.outcome in PASSED, "$path: ${dumps.result.task(path)?.outcome}")
        }
        assertEquals(listOf("", ""), dumps.before, "the committed dumps $CORE_DUMPS")
        assertEquals(dumps.before, dumps.after, "updateKotlinAbi rewrote the committed dumps $CORE_DUMPS")
    }

    @Test
    fun `missing dumps fail the check with the expected-file message`() {
        val output = missingDumps.getOrThrow().output

        // One message for each of the two deleted dumps, at least: --stacktrace repeats them.
        assertTrue(output.split(EXPECTED_FILE_MESSAGE).size - 1 >= 2, output)
        assertTrue("graphics-desktop.api" in output, output)
        assertTrue("graphics-core.klib.api" in output, output)
    }

    @Test
    fun `an unrecorded public declaration fails the check`() {
        assertTrue(ABI_CHANGED_MESSAGE in dumpRuns.getOrThrow().unrecorded.output)
    }

    @Test
    fun `update and check run in one invocation and the dump records the declaration`() {
        val runs = dumpRuns.getOrThrow()

        assertTrue("Probe" in runs.dumpAfterUpdate, runs.dumpAfterUpdate)
    }

    @Test
    fun `a dump with CRLF line endings still passes`() {
        assertEquals(
            TaskOutcome.SUCCESS,
            dumpRuns.getOrThrow().crlfDump.task(":graphics-desktop:checkKotlinAbi")?.outcome,
        )
    }

    @Test
    fun `a dump with an extra trailing newline fails`() {
        assertTrue(ABI_CHANGED_MESSAGE in dumpRuns.getOrThrow().extraNewline.output)
    }

    @Test
    fun `no run executed a Node setup task`() {
        // Cost guard: Node.js belongs to the js test task only. The dry run of `check` executes nothing.
        val runs = dumpRuns.getOrThrow()
        val results = listOf(committedDumps.getOrThrow().result, missingDumps.getOrThrow()) +
            listOf(runs.unrecorded, runs.updateAndCheck, runs.crlfDump, runs.extraNewline)

        val nodeSetups = results.flatMap { result -> result.tasks.map { it.path } }
            .filter { it.endsWith("kotlinNodeJsSetup") }
        assertTrue(nodeSetups.isEmpty(), "Node setup ran: $nodeSetups")
    }

    private companion object {
        const val CORE_DUMP = "graphics-core/api/graphics-core.api"
        const val CORE_KLIB_DUMP = "graphics-core/api/graphics-core.klib.api"
        const val DESKTOP_DUMP = "graphics-desktop/api/graphics-desktop.api"
        val CORE_DUMPS = listOf(CORE_DUMP, CORE_KLIB_DUMP)

        // Both are the Kotlin Gradle plugin's own wording; a plugin bump may reword them.
        const val EXPECTED_FILE_MESSAGE = "Expected file with ABI declarations"
        const val ABI_CHANGED_MESSAGE = "<<<ABI has changed>>>"

        val PASSED = setOf(TaskOutcome.SUCCESS, TaskOutcome.UP_TO_DATE, TaskOutcome.NO_SOURCE)
    }
}
