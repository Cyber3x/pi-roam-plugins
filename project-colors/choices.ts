// The person's choices, a preference each.
import { bool } from "@earendil-works/pi-roam/v1";
import { projectColorsPlugin } from "./plugin.ts";

/** Whether a project's sessions take its color too. */
export const ColorSessions = projectColorsPlugin.preference<boolean>("sessions", {
	version: 1,
	schema: bool(),
	default: false,
});
