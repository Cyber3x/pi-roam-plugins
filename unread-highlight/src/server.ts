// Declares the preferences, so the server keeps and checks them.
import { defineFacet } from "@earendil-works/pi-roam/v1";
import { Preferences } from "@earendil-works/pi-roam/v1/server/preferences";
import { Background, BackgroundCustom, Bold, Dot, Pulse, Text, TextCustom } from "./choices.ts";

export default defineFacet((_host, self) => {
	self.contribute(Preferences, [Background, BackgroundCustom, Pulse, Text, TextCustom, Bold, Dot]);
});
