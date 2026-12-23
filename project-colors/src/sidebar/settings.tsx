// The setting that colors a project's sessions too: its row in Your settings, and its state on the page's root, where
// `project-colors.module.css` reads it.
import { ErrorLine, SwitchRow, useAction } from "@earendil-works/pi-roam/v1/web";
import { type PreferenceControlProps, usePreference } from "@earendil-works/pi-roam/v1/web/preferences";
import { useLayoutEffect } from "react";
import { ColorSessions } from "../choices.ts";

export function ColorSessionsHold() {
	const [on] = usePreference(ColorSessions);
	useLayoutEffect(() => {
		const root = document.documentElement;
		root.toggleAttribute("data-project-color-sessions", on);
		return () => root.removeAttribute("data-project-color-sessions");
	}, [on]);
	return null;
}

/** The switch, saved at once, a refusal under it. */
export function ColorSessionsRow({ label, description }: PreferenceControlProps) {
	const [checked, set] = usePreference(ColorSessions);
	const action = useAction();
	return (
		<>
			<SwitchRow
				checked={checked}
				description={description}
				disabled={action.pending}
				label={label}
				onChange={(on) => action.run((ctx) => set(on, ctx))}
			/>
			{action.error === undefined ? null : (
				<li>
					<ErrorLine text={action.error} />
				</li>
			)}
		</>
	);
}
