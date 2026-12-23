// The sidebar and the settings on page stand-ins: the markup `unread.css` finds an unread session by, and what each
// setting puts on the page's root.
import assert from "node:assert/strict";
import { afterEach, beforeEach, it } from "node:test";
import { BACKGROUND_CONTEXT as context } from "@earendil-works/pi-roam/v1";
import { Project } from "@earendil-works/pi-roam/v1/coding";
import { ReadAt, ROOT_MAIN, SessionWorkspace } from "@earendil-works/pi-roam/v1/sessions";
import { ids } from "@earendil-works/pi-roam/v1/testing";
import { type PageStandIns, pageStandIns, type StandInPlace } from "@earendil-works/pi-roam/v1/testing/page";
import { PageView as PageHost, RowList, usePageView, useRegistry } from "@earendil-works/pi-roam/v1/web";
import { PreferenceViews } from "@earendil-works/pi-roam/v1/web/preferences";
import { fireEvent, waitFor } from "@testing-library/dom";
import { Background, BackgroundCustom, Bold, Dot, Pulse, Text, TextCustom } from "../src/choices.ts";
import { UnreadSessions } from "../src/unread-sessions.ts";
import unreadHighlightWeb from "../src/web.tsx";

const pi = ids.workspace("pi");
const LABELS = new Map<unknown, string>([
	[Background, "Background"],
	[Pulse, "Pulse background"],
	[Text, "Text color"],
	[Bold, "Bold name"],
	[Dot, "Show blue dot"],
]);
let page: PageStandIns;

function Page() {
	const views = useRegistry(PreferenceViews) ?? [];
	return (
		<>
			<PageHost current page={usePageView()} />
			<RowList>
				{views.map((view) => {
					const label = LABELS.get(view.preference);
					return label && <view.component description={undefined} key={label} label={label} />;
				})}
			</RowList>
		</>
	);
}

/** A session answered at 2, its reader having seen the answers up to `read`. */
const session = (id: string, name: string, read: number) => ({
	workspace: ids.workspace(id),
	kind: SessionWorkspace.name,
	name,
	facts: { touchedAt: ids.epochMs(2), summary: { run: "idle", busy: 0, answeredAt: 2, main: ROOT_MAIN } },
	marks: { [ReadAt.name]: read },
});

const project = (id: string, name: string, children: readonly StandInPlace[]): StandInPlace => ({
	workspace: ids.workspace(id),
	kind: Project.name,
	name,
	children,
});

beforeEach(async () => {
	localStorage.clear();
	page = await pageStandIns(
		{
			tree: {
				workspace: pi,
				kind: ids.kind("pi.things.pi"),
				name: "Root",
				children: [
					session("unread", "Fix the feed", 1),
					session("read", "Tidy up", 2),
					project("shop", "Webshop", [project("icons", "Icons", [session("inside", "Export set", 1)])]),
					project("notes", "Notes", [
						{ ...session("pinned", "Rotate the keys", 1), marks: { [ReadAt.name]: 1, "pi.coding.pinned": true } },
					]),
				],
			},
			preferences: [
				[Background, "blue"],
				[BackgroundCustom, "#cfe8ff"],
				[Pulse, false],
				[Text, "standard"],
				[TextCustom, "#0b57d0"],
				[Bold, true],
				[Dot, false],
			],
			selections: [
				{
					selection: UnreadSessions,
					workspace: pi,
					rows: ["unread", "inside", "pinned"].map((id) => ids.workspace(id)),
				},
			],
			builtIns: ["things", "transcript", "mentions", "preferences", "commands", "sessions", "coding"],
			facets: [{ name: "cyber3x.unread-highlight", facet: unreadHighlightWeb }],
			address: `/w/${pi}?app=pi.coding.app`,
		},
		context,
	);
	page.render(<Page />);
	await page.screen.findByRole("link", { name: "Fix the feed" });
});
afterEach(() => page.close(context));

const root = () => document.documentElement;
const look = (property: string) => root().style.getPropertyValue(`--unread-${property}`);

it("finds only the unread session's row, its name, and the time its dot stands in for", () => {
	const rows = document.querySelectorAll(':has(> a[data-coding-row]):has([data-session-mark="unread"])');
	assert.equal(rows.length, 1);
	assert.equal(rows[0]?.querySelector("[data-coding-row-name]")?.textContent, "Fix the feed");
	const time = rows[0]?.querySelector('[data-coding-status]:has([data-session-mark="unread"]) + span');
	assert.equal(time?.querySelectorAll("[data-coding-session-time]").length, 1);
	assert.deepEqual(page.errors, []);
});

it("starts blue and bold, without pulse or dot", () => {
	assert.match(look("background"), /oklch\(93% 0\.045 240\)/);
	assert.match(look("weight"), /emphasis/);
	assert.equal(root().hasAttribute("data-unread-pulse"), false);
	assert.equal(root().hasAttribute("data-unread-no-dot"), true);
});

it("follows the switches", async () => {
	for (const name of ["Pulse background", "Bold name", "Show blue dot"])
		await page.user.click(await page.screen.findByRole("switch", { name }));
	await waitFor(() => assert.equal(root().hasAttribute("data-unread-pulse"), true));
	await waitFor(() => assert.equal(look("weight"), "inherit"));
	await waitFor(() => assert.equal(root().hasAttribute("data-unread-no-dot"), false));
	assert.deepEqual(page.errors, []);
});

it("offers a color picker for a custom background, and saves its color", async () => {
	assert.equal(page.screen.queryByLabelText("Custom background"), null);
	page.behavior.setPreference(Background, "custom");
	const picker = await page.screen.findByLabelText("Custom background");
	fireEvent.input(picker, { target: { value: "#0b2a5b" } });
	await waitFor(() => assert.equal(look("background"), "#0b2a5b"));
	assert.equal(look("text"), "white");
	assert.deepEqual(page.errors, []);
});

it("styles the places above an unread session, each while folded, and not a pinned one's", async () => {
	const css = () =>
		document.adoptedStyleSheets.flatMap((sheet) => [...sheet.cssRules].map((rule) => rule.cssText)).join("\n");
	await waitFor(() => assert.match(css(), /data-coding-fold="?shop/));
	assert.match(css(), /data-coding-fold="?icons/);
	assert.doesNotMatch(css(), /data-coding-fold="?notes/);
	const row = page.screen.getByRole("link", { name: "Webshop" }).parentElement;
	const folded = () =>
		row?.matches(':has(> a[data-coding-row]):has(> [data-coding-fold="shop"][aria-expanded="false"])');
	assert.equal(folded(), true);
	await page.user.click(page.screen.getByRole("button", { name: "Show what is in Webshop" }));
	await waitFor(() => assert.equal(folded(), false));
	assert.deepEqual(page.errors, []);
});
