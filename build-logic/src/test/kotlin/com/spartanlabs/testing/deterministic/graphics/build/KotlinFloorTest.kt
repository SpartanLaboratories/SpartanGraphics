package com.spartanlabs.testing.deterministic.graphics.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.graphics.build.parseKotlinFloor
//endregion

//region 3. Utility / Catch-all
// 3.3 Third party
import org.jetbrains.kotlin.gradle.dsl.KotlinVersion
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertNotNull
import org.junit.jupiter.api.Assertions.assertTrue
import org.junit.jupiter.api.Test
//endregion

/**
 * Set: deterministic. Guards: `parseKotlinFloor`, the mapping of the catalog's `kotlin-floor` to the Kotlin language
 * level of the consumer floor.
 */
class KotlinFloorTest {
    @Test
    fun `the floor and its patch releases parse to Kotlin 2 2`() {
        listOf("2.2.0", "2.2.21").forEach { floor ->
            assertEquals(Result.success(KotlinVersion.KOTLIN_2_2), parseKotlinFloor(floor), "floor '$floor'")
        }
    }

    @Test
    fun `a major dot minor floor parses to Kotlin 2 2`() {
        assertEquals(Result.success(KotlinVersion.KOTLIN_2_2), parseKotlinFloor("2.2"))
    }

    @Test
    fun `a bare major, an empty string and a non-numeric minor fail naming the catalog key`() {
        listOf("2", "", "2.x.0").forEach { floor -> assertFailsNamingTheCatalogKey(floor) }
    }

    @Test
    fun `a floor the compiler does not know fails naming the catalog key`() {
        assertFailsNamingTheCatalogKey("9.9.0")
    }

    private fun assertFailsNamingTheCatalogKey(floor: String) {
        val message = parseKotlinFloor(floor).exceptionOrNull()?.message
        assertNotNull(message, "floor '$floor' must fail with a message")
        assertTrue("kotlin-floor" in message!!, "the message for '$floor' must contain 'kotlin-floor': $message")
    }
}
