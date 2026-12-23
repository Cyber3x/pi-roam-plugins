// The colors a project can have; their shades are in `sidebar/project-colors.module.css`. Imports nothing of Pi Roam's, so its test runs on Node alone.

export const COLORS = ["red", "orange", "yellow", "green", "teal", "blue", "purple", "pink"] as const;
export type Color = (typeof COLORS)[number];

/** A stored mark's color: none for no mark, "none", or a color a later version stored that this one doesn't know. */
export function colorOf(mark: unknown): Color | undefined {
	return COLORS.find((color) => color === mark);
}
