// The page: project rows' folder and menu item in the sidebar, the dialog the item opens, the setting, and the texts.
import { defineFacet, Translations } from "@earendil-works/pi-roam/v1";
import { Project } from "@earendil-works/pi-roam/v1/coding";
import { pageHold } from "@earendil-works/pi-roam/v1/web";
import { CodingRailRows } from "@earendil-works/pi-roam/v1/web/coding";
import { preferenceView } from "@earendil-works/pi-roam/v1/web/preferences";
import { ColorSessions } from "./choices.ts";
import { messages } from "./messages.ts";
import { ProjectFolder } from "./sidebar/folder.tsx";
import { COLOR_ACTION, PickerHold } from "./sidebar/picker.tsx";
import { ColorSessionsHold, ColorSessionsRow } from "./sidebar/settings.tsx";

export default defineFacet((_host, self) => {
	self.contribute(CodingRailRows, [{ kind: Project.name, icon: ProjectFolder, actions: [COLOR_ACTION] }]);
	pageHold(self, PickerHold);
	pageHold(self, ColorSessionsHold);
	preferenceView(self, {
		preference: ColorSessions,
		title: messages.message("sessions"),
		description: messages.message("sessionsLine"),
		group: messages.message("group"),
		component: ColorSessionsRow,
	});
	self.contribute(Translations, messages.translations);
});
