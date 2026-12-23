// The person's choices, a preference each.
import { bool, oneOf, str } from "@earendil-works/pi-roam/v1";
import { BACKGROUNDS, type BackgroundColor, TEXT_COLORS, type TextColor } from "./colors.ts";
import { unreadHighlightPlugin } from "./plugin.ts";

/** A color as a color input gives it. */
const HEX = str({ max: 7, pattern: "^#[0-9a-f]{6}$" });

export const Background = unreadHighlightPlugin.preference<BackgroundColor>("background", {
	version: 1,
	schema: oneOf(...BACKGROUNDS),
	default: "blue",
});
/** The color picked for a "custom" background; kept while a preset is chosen, as `TextCustom` is. */
export const BackgroundCustom = unreadHighlightPlugin.preference<string>("background-custom", {
	version: 1,
	schema: HEX,
	default: "#cfe8ff",
});
export const Pulse = unreadHighlightPlugin.preference<boolean>("pulse", { version: 1, schema: bool(), default: false });
export const Text = unreadHighlightPlugin.preference<TextColor>("text", {
	version: 1,
	schema: oneOf(...TEXT_COLORS),
	default: "standard",
});
export const TextCustom = unreadHighlightPlugin.preference<string>("text-custom", {
	version: 1,
	schema: HEX,
	default: "#0b57d0",
});
export const Bold = unreadHighlightPlugin.preference<boolean>("bold", { version: 1, schema: bool(), default: true });
export const Dot = unreadHighlightPlugin.preference<boolean>("dot", { version: 1, schema: bool(), default: false });
