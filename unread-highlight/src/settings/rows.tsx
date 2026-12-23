// The settings' rows. `colorRow` and `switchRow` make a preference's row as `preferenceView` takes it.
import type { Preference } from "@earendil-works/pi-roam/v1";
import { ErrorLine, SwitchRow, useAction, useMessages, ValueRow } from "@earendil-works/pi-roam/v1/web";
import {
	PreferenceChoice,
	type PreferenceControlProps,
	usePreference,
} from "@earendil-works/pi-roam/v1/web/preferences";
import { useRef, useState } from "react";
import type { BackgroundColor, TextColor } from "../colors.ts";
import { messages } from "../messages.ts";
import styles from "./rows.module.css";

type ColorName = BackgroundColor | TextColor;

/** The row of a color chosen among `colors`, and below it, while that is "custom", the picker of `custom`. */
export function colorRow<T extends ColorName>(
	preference: Preference<T>,
	colors: readonly T[],
	custom: Preference<string>,
	customLabel: "customBackground" | "customText",
) {
	return function ColorChoice(named: PreferenceControlProps) {
		const [value, set] = usePreference(preference);
		const { t } = useMessages(messages);
		const options = colors.map((color) => ({ value: color, label: t<ColorName>(color) }));
		return (
			<>
				<PreferenceChoice<T> onPick={set} options={options} value={value} {...named} />
				{value === "custom" ? <PickerRow label={t(customLabel)} preference={custom} /> : null}
			</>
		);
	};
}

/** The row of an on/off preference, saved at once, a refusal under it. */
export function switchRow(preference: Preference<boolean>) {
	return function SwitchPreference({ label, description }: PreferenceControlProps) {
		const [checked, set] = usePreference(preference);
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
	};
}

/**
 * How long a drag in the color picker rests before its color is saved: a drag gives many a second. A save still goes
 * out once the row is gone, as `UnreadLookHold` holds the same preferences for the page's life.
 */
const SAVE_AFTER_MS = 120;

/** A color preference's row: the browser's own color picker, saved as it is dragged, a refusal under it. */
function PickerRow({ preference, label }: { readonly preference: Preference<string>; readonly label: string }) {
	const [saved, set] = usePreference(preference);
	const action = useAction();
	// The color under the pointer until its save answers; the latest pick alone clears it.
	const [draft, setDraft] = useState<string>();
	const [refusal, setRefusal] = useState<string>();
	const latest = useRef(0);
	const pick = (color: string) => {
		const mine = ++latest.current;
		setDraft(color);
		setTimeout(async () => {
			if (mine !== latest.current) return;
			const result = await action.overlap((ctx) => set(color, ctx));
			if (mine !== latest.current) return;
			setDraft(undefined);
			setRefusal(result.kind === "failed" ? result.error : undefined);
		}, SAVE_AFTER_MS);
	};
	return (
		<>
			<ValueRow
				control={
					<input
						aria-label={label}
						className={styles.color}
						onChange={(event) => pick(event.target.value)}
						type="color"
						value={draft ?? saved}
					/>
				}
				label={label}
			/>
			{refusal === undefined ? null : (
				<li>
					<ErrorLine text={refusal} />
				</li>
			)}
		</>
	);
}
