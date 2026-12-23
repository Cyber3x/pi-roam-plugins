// The texts people read.
import { unreadHighlightPlugin } from "./plugin.ts";

export const messages = unreadHighlightPlugin.messages({
	en: {
		group: "Unread sessions",
		background: "Background",
		pulse: "Pulse background",
		pulseLine: "Fades between highlighted and normal. Stays still if your device reduces motion.",
		text: "Text color",
		bold: "Bold name",
		dot: "Show blue dot",
		dotLine: "When off, the session's time shows in its place.",
		standard: "Black (white in dark theme)",
		blue: "Blue",
		green: "Green",
		yellow: "Yellow",
		orange: "Orange",
		pink: "Pink",
		red: "Red",
		purple: "Purple",
		none: "None",
		custom: "Custom",
		customBackground: "Custom background",
		customText: "Custom text color",
	},
});
