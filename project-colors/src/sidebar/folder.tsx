// A project's folder icon in the sidebar, in its color, and the menu item's icon.
import { FolderIcon, FolderOpenIcon } from "@earendil-works/pi-roam/v1/web";
import type { RailRow } from "@earendil-works/pi-roam/v1/web/coding";
import { type Color, colorOf } from "../colors.ts";
import { ProjectColor } from "../mark.ts";
import styles from "./project-colors.module.css";

/** The color the reader gave the project of `row`, if any. */
export function colorOfRow(row: RailRow): Color | undefined {
	return row.kind === "workspace" && row.presence.kind === "present"
		? colorOf(row.presence.marks[ProjectColor.name])
		: undefined;
}

/**
 * A project row's icon. A row's icon isn't told whether its project is unfolded, so both folders are drawn, no element
 * around them (the sidebar sizes its icon as a direct child), and the style shows one by the fold button around them. Their
 * `data-project-color` colors them, the project's name and, if the person asks, its sessions (`project-colors.module.css`).
 */
export function ProjectFolder({ row }: { readonly row: RailRow }) {
	const color = colorOfRow(row) ?? "none";
	return (
		<>
			<FolderIcon className={styles.closed} data-project-color={color} />
			<FolderOpenIcon className={styles.open} data-project-color={color} />
		</>
	);
}

/** The menu item's icon, a drop of paint. */
export function PaintIcon() {
	return (
		<svg aria-hidden="true" fill="none" height="20" viewBox="0 0 20 20" width="20">
			<path
				d="M10 2.8C7.6 5.6 5 8.9 5 12a5 5 0 0 0 10 0c0-3.1-2.6-6.4-5-9.2Z"
				stroke="currentColor"
				strokeLinejoin="round"
				strokeWidth="1.5"
			/>
		</svg>
	);
}
