// The menu item "Color…" and the dialog it opens. An item of the sidebar's menu only runs a function, so it names the
// project here and the page's hold (`PickerHold`) draws the dialog.
import { Button } from "@earendil-works/elanor-react";
import { MyMarks, type WorkspaceId } from "@earendil-works/pi-roam/v1";
import { ErrorLine, FolderIcon, SheetFrame, useAction, useHeld, useMessages } from "@earendil-works/pi-roam/v1/web";
import type { RailAction } from "@earendil-works/pi-roam/v1/web/coding";
import { useDialog } from "@earendil-works/pi-roam/v1/web/kit";
import { useSyncExternalStore } from "react";
import { COLORS } from "../colors.ts";
import { type ColorChoice, ProjectColor } from "../mark.ts";
import { messages } from "../messages.ts";
import { projectColorsPlugin } from "../plugin.ts";
import { colorOfRow, PaintIcon } from "./folder.tsx";
import styles from "./project-colors.module.css";

type Picking = { readonly project: WorkspaceId; readonly name: string; readonly color: ColorChoice };

let picking: Picking | undefined;
const listeners = new Set<() => void>();
const subscribe = (changed: () => void) => {
	listeners.add(changed);
	return () => void listeners.delete(changed);
};
function setPicking(next: Picking | undefined): void {
	picking = next;
	for (const changed of listeners) changed();
}

/** "Color…" in a project's menu, between Share and Settings. */
export const COLOR_ACTION: RailAction = {
	id: projectColorsPlugin.id("color"),
	title: messages.message("color"),
	order: 70,
	icon: PaintIcon,
	run: async (row) => {
		if (row.kind !== "workspace") return;
		const next: Picking = { project: row.workspace, name: row.name, color: colorOfRow(row) ?? "none" };
		// Once the menu closed, which it does when this returns: on a phone the menu is a sheet, whose close takes every
		// sheet above it along; on a desktop its close gives the focus back to the row.
		setTimeout(() => setPicking(next));
	},
};

/** Draws the dialog of the project being colored, on every page. */
export function PickerHold() {
	const now = useSyncExternalStore(subscribe, () => picking);
	return now === undefined ? null : <ColorDialog key={now.project} {...now} />;
}

const NO_READ = [] as const;
const CHOICES: readonly ColorChoice[] = ["none", ...COLORS];

function ColorDialog({ project, name, color: chosen }: Picking) {
	const { t } = useMessages(messages);
	const { sheet, open } = useDialog(() => setPicking(undefined));
	const hold = useHeld(MyMarks, {}, NO_READ);
	const marks = hold.kind === "ready" ? hold.held : undefined;
	const action = useAction(marks);
	if (!open) return null;
	const pick = async (value: ColorChoice) => {
		if (marks === undefined) return;
		const change = { workspace: project, row: project, mark: ProjectColor.name, value };
		const result = await action.run((ctx) => marks.plain.set(change, ctx));
		if (result.kind === "done") sheet.close();
	};
	return (
		<SheetFrame onClose={sheet.close} title={t("title", name)}>
			<div className={styles.colors}>
				{CHOICES.map((color) => (
					<Button
						aria-pressed={color === chosen}
						className={styles.color}
						disabled={marks === undefined || action.pending}
						hierarchy="tertiary"
						iconStart={<FolderIcon data-project-color={color} />}
						key={color}
						onClick={() => pick(color)}
					>
						{t(color)}
					</Button>
				))}
			</div>
			<ErrorLine text={action.error ?? (hold.kind === "failed" ? hold.error : undefined)} />
		</SheetFrame>
	);
}
