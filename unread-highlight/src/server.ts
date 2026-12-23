// Declares the preferences, so the server keeps and checks them, and the list of unread sessions the page asks for.
import { defineFacet } from "@earendil-works/pi-roam/v1";
import { serveSelections } from "@earendil-works/pi-roam/v1/server";
import { Preferences } from "@earendil-works/pi-roam/v1/server/preferences";
import { Background, BackgroundCustom, Bold, Dot, Pulse, Text, TextCustom } from "./choices.ts";
import { UnreadSessions } from "./unread-sessions.ts";

export default defineFacet((host, self) => {
	serveSelections(host, [UnreadSessions]);
	self.contribute(Preferences, [Background, BackgroundCustom, Pulse, Text, TextCustom, Bold, Dot]);
});
