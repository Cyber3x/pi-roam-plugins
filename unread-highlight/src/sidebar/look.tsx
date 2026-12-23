// The look of unread sessions in the sidebar: puts the person's choices on the page's root, where `unread.css` reads them.
import { usePreference } from "@earendil-works/pi-roam/v1/web/preferences";
import { useLayoutEffect } from "react";
import { Background, BackgroundCustom, Bold, Dot, Pulse, Text, TextCustom } from "../choices.ts";
import { backgroundCss, textCss } from "../colors.ts";
import "./unread.css";

/** Keeps the page's root at the person's choices, for the page's life. */
export function UnreadLookHold() {
	const [background] = usePreference(Background);
	const [backgroundCustom] = usePreference(BackgroundCustom);
	const [pulse] = usePreference(Pulse);
	const [text] = usePreference(Text);
	const [textCustom] = usePreference(TextCustom);
	const [bold] = usePreference(Bold);
	const [dot] = usePreference(Dot);
	useLayoutEffect(() => {
		const root = document.documentElement;
		const fill = backgroundCss(background, backgroundCustom);
		const name = textCss(text, textCustom, background, backgroundCustom);
		const look = {
			"--unread-background": fill.rest,
			"--unread-background-hover": fill.hover,
			"--unread-text": name.on,
			"--unread-text-faded": name.off,
			"--unread-weight": bold ? "var(--semantic-font-weight-ui-emphasis)" : "inherit",
		};
		for (const [property, value] of Object.entries(look)) root.style.setProperty(property, value);
		root.toggleAttribute("data-unread-pulse", pulse);
		root.toggleAttribute("data-unread-no-dot", !dot);
		return () => {
			for (const property of Object.keys(look)) root.style.removeProperty(property);
			root.removeAttribute("data-unread-pulse");
			root.removeAttribute("data-unread-no-dot");
		};
	}, [background, backgroundCustom, pulse, text, textCustom, bold, dot]);
	return null;
}
