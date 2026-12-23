// The sidebar on page stand-ins: a project's folder in its color, and picking one from the project's menu.
import assert from "node:assert/strict";
import { afterEach, beforeEach, it } from "node:test";
import { BACKGROUND_CONTEXT as context } from "@earendil-works/pi-roam/v1";
import { Project } from "@earendil-works/pi-roam/v1/coding";
import { ids } from "@earendil-works/pi-roam/v1/testing";
import { type PageStandIns, pageStandIns } from "@earendil-works/pi-roam/v1/testing/page";
import { PageView as PageHost, RowList, usePageView, useRegistry } from "@earendil-works/pi-roam/v1/web";
import { PreferenceViews } from "@earendil-works/pi-roam/v1/web/preferences";
import { waitFor } from "@testing-library/dom";
import { ColorSessions } from "../src/choices.ts";
import { ProjectColor } from "../src/mark.ts";
import projectColorsWeb from "../src/web.tsx";

const pi = ids.workspace("pi");
const shop = ids.workspace("shop");
let page: PageStandIns;

function Page() {
	const setting = useRegistry(PreferenceViews)?.find(({ preference }) => preference === ColorSessions);
	return (
		<>
			<PageHost current page={usePageView()} />
			<RowList>{setting && <setting.component description={undefined} label="Color sessions too" />}</RowList>
		</>
	);
}

beforeEach(async () => {
	localStorage.clear();
	page = await pageStandIns(
		{
			tree: {
				workspace: pi,
				kind: ids.kind("pi.things.pi"),
				name: "Root",
				children: [
					{ workspace: shop, kind: Project.name, name: "Webshop" },
					{
						workspace: ids.workspace("blog"),
						kind: Project.name,
						name: "Blog",
						marks: { [ProjectColor.name]: "teal" },
					},
				],
			},
			preferences: [[ColorSessions, false]],
			builtIns: ["things", "transcript", "mentions", "preferences", "commands", "coding"],
			facets: [{ name: "cyber3x.project-colors", facet: projectColorsWeb }],
			address: `/w/${pi}?app=pi.coding.app`,
		},
		context,
	);
	page.render(<Page />);
	await page.screen.findByRole("link", { name: "Webshop" });
});
afterEach(() => page.close(context));

const colorOfShown = (project: string) =>
	page.screen
		.getByRole("link", { name: project })
		.parentElement?.querySelector("[data-project-color]")
		?.getAttribute("data-project-color") ?? null;

async function openPicker(project: string) {
	await page.user.pointer({ keys: "[MouseRight]", target: page.screen.getByRole("link", { name: project }) });
	await page.user.click(await page.screen.findByRole("menuitem", { name: "Color…" }));
	await page.screen.findByRole("dialog", { name: `Color of ${project}` });
}

it("shows each project's own color", () => {
	assert.equal(colorOfShown("Blog"), "teal");
	assert.equal(colorOfShown("Webshop"), "none");
});

it("colors a project from its right-click menu, and closes the dialog", async () => {
	await openPicker("Webshop");
	await page.user.click(page.screen.getByRole("button", { name: "Red" }));
	await waitFor(() => assert.equal(colorOfShown("Webshop"), "red"));
	await waitFor(() => assert.equal(page.screen.queryByRole("dialog"), null));
	assert.equal(colorOfShown("Blog"), "teal");
	assert.deepEqual(page.errors, []);
});

it("says which color is chosen, and clears it with None", async () => {
	await openPicker("Blog");
	assert.equal(page.screen.getByRole("button", { name: "Teal" }).getAttribute("aria-pressed"), "true");
	await page.user.click(page.screen.getByRole("button", { name: "None" }));
	await waitFor(() => assert.equal(colorOfShown("Blog"), "none"));
	assert.deepEqual(page.errors, []);
});

it("colors sessions only while the setting is on", async () => {
	const on = () => document.documentElement.hasAttribute("data-project-color-sessions");
	assert.equal(on(), false);
	await page.user.click(await page.screen.findByRole("switch", { name: "Color sessions too" }));
	await waitFor(() => assert.equal(on(), true));
	await page.user.click(page.screen.getByRole("switch", { name: "Color sessions too" }));
	await waitFor(() => assert.equal(on(), false));
	assert.deepEqual(page.errors, []);
});
