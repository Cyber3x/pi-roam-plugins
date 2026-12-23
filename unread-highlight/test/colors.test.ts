import assert from "node:assert/strict";
import { it } from "node:test";
import { textCss } from "../src/colors.ts";

it("puts standard text in black or white by a custom background", () => {
	const on = (background: string) => textCss("standard", "#0b57d0", "custom", background).on;
	assert.equal(on("#ffffff"), "black");
	assert.equal(on("#cfe8ff"), "black");
	assert.equal(on("#ffff00"), "black");
	assert.equal(on("#000000"), "white");
	assert.equal(on("#0b2a5b"), "white");
});

it("leaves chosen text colors and preset backgrounds alone", () => {
	assert.deepEqual(textCss("custom", "#0b57d0", "custom", "#000000"), { on: "#0b57d0", off: "#0b57d0" });
	const preset = textCss("standard", "#0b57d0", "blue", "#000000");
	assert.equal(preset.on, preset.off);
});
