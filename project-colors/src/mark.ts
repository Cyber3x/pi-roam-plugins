// The person's own mark on a project: its color. Pi Roam keeps it with the project's row, private to the person who set
// it, and hands it to the page with the sidebar's rows.
import { oneOf } from "@earendil-works/pi-roam/v1";
import { COLORS, type Color } from "./colors.ts";
import { projectColorsPlugin } from "./plugin.ts";

/** "none", the fallback, is stored as no mark. */
export const ProjectColor = projectColorsPlugin.mark("color", oneOf("none", ...COLORS), "none");

export type ColorChoice = Color | "none";
