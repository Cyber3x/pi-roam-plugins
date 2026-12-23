// The page: the look of unread sessions in the sidebar, the settings' rows, and the texts.
import { defineFacet, Translations } from "@earendil-works/pi-roam/v1";
import { pageHold } from "@earendil-works/pi-roam/v1/web";
import { preferenceView } from "@earendil-works/pi-roam/v1/web/preferences";
import { Background, BackgroundCustom, Bold, Dot, Pulse, Text, TextCustom } from "./choices.ts";
import { BACKGROUNDS, TEXT_COLORS } from "./colors.ts";
import { messages } from "./messages.ts";
import { colorRow, switchRow } from "./settings/rows.tsx";
import { FoldedUnreadHold } from "./sidebar/folded.tsx";
import { UnreadLookHold } from "./sidebar/look.tsx";

export default defineFacet((_host, self) => {
	pageHold(self, UnreadLookHold);
	pageHold(self, FoldedUnreadHold);
	const group = messages.message("group");
	preferenceView(self, {
		preference: Background,
		title: messages.message("background"),
		group,
		component: colorRow(Background, BACKGROUNDS, BackgroundCustom, "customBackground"),
	});
	preferenceView(self, {
		preference: Pulse,
		title: messages.message("pulse"),
		description: messages.message("pulseLine"),
		group,
		component: switchRow(Pulse),
	});
	preferenceView(self, {
		preference: Text,
		title: messages.message("text"),
		group,
		component: colorRow(Text, TEXT_COLORS, TextCustom, "customText"),
	});
	preferenceView(self, {
		preference: Bold,
		title: messages.message("bold"),
		group,
		component: switchRow(Bold),
	});
	preferenceView(self, {
		preference: Dot,
		title: messages.message("dot"),
		description: messages.message("dotLine"),
		group,
		component: switchRow(Dot),
	});
	self.contribute(Translations, messages.translations);
});
