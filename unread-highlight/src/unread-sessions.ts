// The sessions with an unread answer: the sidebar draws nothing of what a folded project holds, so the page asks the
// server for them.
import { allOf, attention, unread } from "@earendil-works/pi-roam/v1";
import { ReadAt, SessionSummary, SessionWorkspace } from "@earendil-works/pi-roam/v1/sessions";
import { unreadHighlightPlugin } from "./plugin.ts";

/** A session that works or failed shows that instead of being unread (the sessions plugin's `markOf`), so not here. */
export const UnreadSessions = unreadHighlightPlugin.selection("unread-sessions", {
	kinds: [SessionWorkspace],
	depth: "below",
	where: allOf(attention("none", "needs-you"), unread(ReadAt, SessionSummary.field("answeredAt"))),
	sort: [{ by: "touchedAt", dir: "desc" }],
});
