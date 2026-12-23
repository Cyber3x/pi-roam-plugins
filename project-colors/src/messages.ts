// The texts people read.
import { projectColorsPlugin } from "./plugin.ts";

export const messages = projectColorsPlugin.messages({
	en: {
		color: "Color…",
		title: (project: string) => `Color of ${project}`,
		group: "Project colors",
		sessions: "Color sessions too",
		sessionsLine: "A project's sessions take its color in the sidebar. Pinned ones don't.",
		none: "None",
		red: "Red",
		orange: "Orange",
		yellow: "Yellow",
		green: "Green",
		teal: "Teal",
		blue: "Blue",
		purple: "Purple",
		pink: "Pink",
	},
});
