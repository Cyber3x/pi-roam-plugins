// The colors a person can choose and their CSS. Imports nothing of Pi Roam's, so its test runs on Node alone.

export const BACKGROUNDS = ["blue", "green", "yellow", "orange", "pink", "purple", "none", "custom"] as const;
export const TEXT_COLORS = ["standard", "blue", "green", "orange", "red", "purple", "custom"] as const;
export type BackgroundColor = (typeof BACKGROUNDS)[number];
export type TextColor = (typeof TEXT_COLORS)[number];

type Fill = { readonly rest: string; readonly hover: string };

const STANDARD_TEXT = "light-dark(black, white)";

/** A background at rest and under the pointer; each color for the light theme, then the dark one. */
const BACKGROUND_CSS: Readonly<Record<Exclude<BackgroundColor, "custom">, Fill>> = {
	blue: fill(240),
	green: fill(150),
	yellow: fill(95),
	orange: fill(60),
	pink: fill(0),
	purple: fill(300),
	none: { rest: "transparent", hover: "var(--semantic-color-background-fill-ghost-neutral-hover)" },
};

const TEXT_CSS: Readonly<Record<Exclude<TextColor, "custom">, string>> = {
	standard: STANDARD_TEXT,
	blue: ink(250),
	green: ink(150),
	orange: ink(50),
	red: ink(25),
	purple: ink(300),
};

function fill(hue: number): Fill {
	return {
		rest: `light-dark(oklch(93% 0.045 ${hue}), oklch(32% 0.07 ${hue}))`,
		hover: `light-dark(oklch(89% 0.065 ${hue}), oklch(37% 0.08 ${hue}))`,
	};
}

function ink(hue: number): string {
	return `light-dark(oklch(43% 0.14 ${hue}), oklch(86% 0.09 ${hue}))`;
}

/** The background's CSS; a custom color (`#rrggbb`) is the same in both themes. */
export function backgroundCss(color: BackgroundColor, custom: string): Fill {
	if (color !== "custom") return BACKGROUND_CSS[color];
	return { rest: custom, hover: `color-mix(in oklab, ${custom} 88%, ${STANDARD_TEXT})` };
}

/**
 * The name's color on the highlight (`on`) and with the highlight faded away (`off`). The standard text on a custom
 * background is black or white by that background, not by the theme, so it always reads.
 */
export function textCss(color: TextColor, custom: string, background: BackgroundColor, backgroundCustom: string) {
	if (color === "custom") return { on: custom, off: custom };
	const off = TEXT_CSS[color];
	return { on: color === "standard" && background === "custom" ? readableOn(backgroundCustom) : off, off };
}

/** Black or white, whichever contrasts more with `#rrggbb` (WCAG's relative luminance). */
function readableOn(color: string): "black" | "white" {
	const [r, g, b] = [1, 3, 5].map((at) => {
		const part = Number.parseInt(color.slice(at, at + 2), 16) / 255;
		return part <= 0.04045 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4;
	}) as [number, number, number];
	return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.179 ? "black" : "white";
}
