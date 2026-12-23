// The look of a folded project with an unread session inside, at any depth: the same as an unread session's.
import { PI_WORKSPACE, type WorkspaceId } from "@earendil-works/pi-roam/v1";
import { useAction, useLocate, useSelection } from "@earendil-works/pi-roam/v1/web";
import { useEffect, useLayoutEffect } from "react";
import { unreadHighlightPlugin } from "../plugin.ts";
import { UnreadSessions } from "../unread-sessions.ts";

/** One list for the page's life, not one per history entry. */
const SCREEN = { screen: unreadHighlightPlugin.id("page") };

/** The coding plugin's own mark, not public API: should its name change, a pinned session counts as inside again. */
const PINNED = "pi.coding.pinned";

export function FoldedUnreadHold() {
	const list = useSelection(UnreadSessions, { workspace: PI_WORKSPACE, ...SCREEN });
	const { overlap } = useAction();
	const more = list.kind === "ready" && list.moreAfter ? list.more : undefined;
	const loaded = list.kind === "ready" ? list.rows.length : 0;
	// biome-ignore lint/correctness/useExhaustiveDependencies: once per page loaded, so a page that fails isn't asked for forever.
	useEffect(() => {
		if (more !== undefined) void overlap((ctx) => more(ctx));
	}, [loaded, more === undefined]);
	if (list.kind !== "ready") return null;
	// The sidebar lists a pinned session apart from its project, so unfolding the project wouldn't show it.
	const inside = list.rows.filter((row) => row.marks[PINNED] !== true);
	return [...new Set(inside.map((row) => row.parent))].map((parent) => <UnreadPath key={parent} parent={parent} />);
}

/** Styles `parent` and every place above it: whichever of them is folded hides the session. */
function UnreadPath({ parent }: { readonly parent: WorkspaceId }) {
	const located = useLocate({ kind: "workspace", workspace: parent });
	const css = located.kind === "ready" ? foldedCss(located.path.map((place) => place.workspace)) : undefined;
	useLayoutEffect(() => {
		if (css === undefined) return;
		// Not a `<style>`: the page's content security policy refuses inline ones.
		const sheet = new CSSStyleSheet();
		sheet.replaceSync(css);
		document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
		return () => {
			document.adoptedStyleSheets = document.adoptedStyleSheets.filter((other) => other !== sheet);
		};
	}, [css]);
	return null;
}

/**
 * The rules for the rows of `places` while folded. They name the places, as the sidebar's rows can't be given an
 * attribute from outside; the values and keyframes are `unread.css`'s. Only the background's image is set, so a selected
 * or hovered row's own fill still shows where the highlight fades out.
 */
export function foldedCss(places: readonly WorkspaceId[]): string {
	const folds = places.map((place) => `[data-coding-fold=${JSON.stringify(place)}]`).join(", ");
	const row = `:has(> a[data-coding-row]):has(> :is(${folds})[aria-expanded="false"])`;
	const name = "[data-coding-row-name]";
	// The folder or chevron too, so it reads on a dark background; an icon with a color of its own keeps it.
	const words = `:is(${name}, [data-coding-fold] > *)`;
	return `
		${row} {
			--unread-fill: var(--unread-background);
			background-image: linear-gradient(to right, var(--unread-fill) 40%, transparent);
		}
		${row} ${words} { color: var(--unread-text); }
		${row} ${name} { font-weight: var(--unread-weight); }
		@media (prefers-reduced-motion: no-preference) {
			[data-unread-pulse] ${row} { animation: unread-highlight-pulse 1.2s ease-in-out infinite alternate; }
			[data-unread-pulse] ${row} ${words} { animation: unread-highlight-pulse-text 1.2s ease-in-out infinite alternate; }
		}
		@media (hover: hover) {
			:root ${row}:hover { --unread-fill: var(--unread-background-hover); animation: none; }
			:root ${row}:hover ${words} { animation: none; }
		}
	`;
}
