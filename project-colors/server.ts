// Declares the mark and the preference, so the server keeps and checks them.
import { defineFacet } from "@earendil-works/pi-roam/v1";
import { serveMarks } from "@earendil-works/pi-roam/v1/server";
import { Preferences } from "@earendil-works/pi-roam/v1/server/preferences";
import { ColorSessions } from "./choices.ts";
import { ProjectColor } from "./mark.ts";

export default defineFacet((host, self) => {
	serveMarks(host, [ProjectColor]);
	self.contribute(Preferences, [ColorSessions]);
});
