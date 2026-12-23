import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { it } from "node:test";
import { COLORS, colorOf } from "../src/colors.ts";

it("reads a mark's color, and none from no mark or one it doesn't know", () => {
	assert.equal(colorOf("teal"), "teal");
	for (const mark of [undefined, "none", "mauve", 3]) assert.equal(colorOf(mark), undefined);
});

it("has a shade for every color", async () => {
	const css = await readFile(new URL("../src/sidebar/project-colors.module.css", import.meta.url), "utf8");
	for (const color of COLORS) assert.ok(css.includes(`[data-project-color="${color}"]`), color);
});
