package com.spartanlabs.testing.deterministic.graphics.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.graphics.build.SpartanBuild
import com.spartanlabs.graphics.build.parseTestSets
import com.spartanlabs.graphics.build.testSetFilterPattern
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertNotNull
import org.junit.jupiter.api.Assertions.assertTrue
import org.junit.jupiter.api.Test
//endregion

/**
 * Set: deterministic. Guards: the fixed list of selectable test sets, the parsing of `-PtestSet` (`parseTestSets`) and
 * the filter pattern of a set (`testSetFilterPattern`).
 */
class TestSetsTest {
    private val known = SpartanBuild.TEST_SETS

    @Test
    fun `the six selectable sets are fixed in order`() {
        assertEquals(
            listOf("component", "integration", "deterministic", "e2e", "nonfunctional", "uat"),
            SpartanBuild.TEST_SETS,
        )
    }

    @Test
    fun `an absent or blank request selects no set`() {
        listOf(null, "", "  ").forEach { raw ->
            assertEquals(Result.success(emptyList<String>()), parseTestSets(raw, known), "request '$raw'")
        }
    }

    @Test
    fun `a single known set is accepted`() {
        assertEquals(Result.success(listOf("component")), parseTestSets("component", known))
    }

    @Test
    fun `several sets keep their order and are trimmed`() {
        assertEquals(
            Result.success(listOf("deterministic", "component")),
            parseTestSets("deterministic, component", known),
        )
    }

    @Test
    fun `duplicate sets are dropped`() {
        assertEquals(Result.success(listOf("component", "uat")), parseTestSets("component,component,uat", known))
    }

    @Test
    fun `blank entries between commas are ignored`() {
        assertEquals(Result.success(listOf("component", "uat")), parseTestSets("component,,uat", known))
    }

    @Test
    fun `an unknown set fails and the message names it and lists the known sets`() {
        // "Component" fails too: set names are case-sensitive.
        listOf("bogus", "Component").forEach { raw ->
            val message = parseTestSets(raw, known).exceptionOrNull()?.message
            assertNotNull(message, "request '$raw' must fail with a message")
            (listOf("-PtestSet", raw) + known).forEach { fragment ->
                assertTrue(fragment in message!!, "the message for '$raw' must contain '$fragment': $message")
            }
        }
    }

    @Test
    fun `gating is rejected and the message says the gating set is the pre-commit run`() {
        val message = parseTestSets("gating", known).exceptionOrNull()?.message
        assertNotNull(message, "request 'gating' must fail with a message")
        (listOf("-PtestSet", "'gating' is not selectable", "section \"Test sets\"") + known).forEach { fragment ->
            assertTrue(fragment in message!!, "the message must contain '$fragment': $message")
        }
    }

    @Test
    fun `the filter pattern is the set package with a wildcard`() {
        assertEquals("com.spartanlabs.testing.component.*", testSetFilterPattern("component"))
    }
}
