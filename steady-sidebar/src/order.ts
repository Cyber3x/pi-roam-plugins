// Shows the sidebar's sessions in the order they were made, the newest first. Pi Roam sorts them by their last activity
// and has no way to change that, so its rows stay as they are and only their place on screen (CSS `order`: each list is
// a flex column) is set. The `data-coding-*` attributes are the coding plugin's own markup, not public API: check them
// if sessions move again after an update. Imports nothing of Pi Roam's.

/** A session's row in the tree, or in Pinned. */
const SESSION = 'li[data-coding-item-of="session"], li[data-coding-pinned-item]';

/** A session's id: a UUIDv7, which starts with the time it was made, so ids sort as their sessions were made. */
const idOf = (row: HTMLElement): string => row.dataset.codingItem ?? row.dataset.codingPinnedItem ?? "";

const isSession = (row: Element): row is HTMLElement => row.matches(SESSION);

/** Places every list of sessions below `rail`: what stands before its sessions stays before them, the rest after. */
export function place(rail: HTMLElement): void {
	const lists = new Set<HTMLElement>();
	for (const row of rail.querySelectorAll<HTMLElement>(SESSION)) if (row.parentElement) lists.add(row.parentElement);
	for (const list of lists) {
		const rows = [...list.children].filter((row): row is HTMLElement => row instanceof HTMLElement);
		const sessions = rows.filter(isSession).sort((a, b) => (idOf(a) < idOf(b) ? 1 : -1));
		const placeOf = new Map(sessions.map((row, at) => [row, at + 1]));
		let after = false;
		for (const row of rows) {
			const at = placeOf.get(row);
			if (at !== undefined) after = true;
			const order = String(at ?? (after ? sessions.length + 1 : 0));
			if (row.style.order !== order) row.style.order = order;
		}
		// Tab goes through the rows as they show, in browsers that know it.
		list.style.setProperty("reading-flow", "flex-visual");
	}
}

/** Keeps `rail` placed as its rows come, go and move, before each is painted; answers how to stop, all as it was. */
export function keepPlaced(rail: HTMLElement): () => void {
	place(rail);
	const observer = new MutationObserver(() => place(rail));
	observer.observe(rail, { childList: true, subtree: true });
	return () => {
		observer.disconnect();
		for (const row of rail.querySelectorAll<HTMLElement>(SESSION)) {
			const list = row.parentElement;
			list?.style.removeProperty("reading-flow");
			for (const each of list?.children ?? []) if (each instanceof HTMLElement) each.style.removeProperty("order");
		}
	};
}
