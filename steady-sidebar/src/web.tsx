// The page: a sidebar section that draws nothing and, from inside the sidebar, keeps its sessions in place.
import { defineFacet } from "@earendil-works/pi-roam/v1";
import { CodingRailSections } from "@earendil-works/pi-roam/v1/web/coding";
import { useLayoutEffect, useRef } from "react";
import { keepPlaced } from "./order.ts";
import { steadySidebarPlugin } from "./plugin.ts";

export default defineFacet((_host, self) => {
	self.contribute(CodingRailSections, [
		{ slot: "header", part: steadySidebarPlugin.id("order"), order: 99, component: Steady },
	]);
});

function Steady() {
	const here = useRef<HTMLSpanElement>(null);
	useLayoutEffect(() => {
		const rail = here.current?.closest<HTMLElement>("[data-coding-rail]");
		return rail ? keepPlaced(rail) : undefined;
	}, []);
	return <span hidden ref={here} />;
}
