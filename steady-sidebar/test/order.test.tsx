// A page test for its window alone: the sidebar's lists as the coding plugin draws them.
import assert from "node:assert/strict";
import { afterEach, beforeEach, it } from "node:test";
import { BACKGROUND_CONTEXT as context } from "@earendil-works/pi-roam/v1";
import { ids } from "@earendil-works/pi-roam/v1/testing";
import { type PageStandIns, pageStandIns } from "@earendil-works/pi-roam/v1/testing/page";
import { useRegistry } from "@earendil-works/pi-roam/v1/web";
import { CodingRailSections } from "@earendil-works/pi-roam/v1/web/coding";
import { waitFor } from "@testing-library/dom";
import { useState } from "react";
import { flushSync } from "react-dom";
import steadyWeb from "../src/web.tsx";

let page: PageStandIns;
beforeEach(async () => {
	page = await pageStandIns(
		{
			tree: { workspace: ids.workspace("pi"), kind: ids.kind("pi.things.pi"), name: "Root" },
			builtIns: ["things", "transcript", "mentions", "preferences", "commands", "coding"],
			facets: [{ name: "cyber3x.steady-sidebar", facet: steadyWeb }],
		},
		context,
	);
});
afterEach(() => page.close(context));

/** Lists other sessions. */
let list: (sessions: readonly string[]) => void;

/** The sidebar with the sessions `first`, then `list`'s, in Pi Roam's order, between a document and a project; this plugin's section in it. */
function Rail({ first }: { readonly first: readonly string[] }) {
	const [sessions, set] = useState(first);
	list = set;
	const section = useRegistry(CodingRailSections)?.find(({ part }) => part.startsWith("cyber3x."));
	// biome-ignore lint/suspicious/noExplicitAny: the section reads neither of its props.
	const Section = section?.component as any;
	return (
		<nav data-coding-rail="pi">
			{Section === undefined ? null : <Section />}
			<ul>
				<li data-coding-item="doc">doc</li>
				{sessions.map((id) => (
					<li data-coding-item={id} data-coding-item-of="session" key={id}>
						{id}
					</li>
				))}
				<li data-coding-item="project" data-coding-item-of="place">
					project
				</li>
			</ul>
			<ul>
				{sessions.map((id) => (
					<li data-coding-pinned-item={id} key={id}>
						{id}
					</li>
				))}
				<li>more</li>
			</ul>
		</nav>
	);
}

/** What list `at` shows, from the top. */
const shown = (at: number) =>
	[...(document.querySelectorAll("nav ul")[at]?.children ?? [])]
		.map((row) => ({ text: row.textContent, order: Number((row as HTMLElement).style.order) }))
		.sort((a, b) => a.order - b.order)
		.map(({ text }) => text);

it("keeps sessions by when they were made as they move, come and go", async () => {
	page.render(<Rail first={["01b", "01c", "01a"]} />);
	await waitFor(() => assert.deepEqual(shown(0), ["doc", "01c", "01b", "01a", "project"]));
	assert.deepEqual(shown(1), ["01c", "01b", "01a", "more"]);
	flushSync(() => list(["01a", "01b", "01c"]));
	await waitFor(() => assert.deepEqual(shown(0), ["doc", "01c", "01b", "01a", "project"]));
	flushSync(() => list(["01a", "01d", "01c"]));
	await waitFor(() => assert.deepEqual(shown(0), ["doc", "01d", "01c", "01a", "project"]));
	assert.deepEqual(shown(1), ["01d", "01c", "01a", "more"]);
	assert.deepEqual(page.errors, []);
});
