"use client";

import { BrowserFrame } from "@/components/design-system/BrowserFrame";
import { StatusDot } from "@/components/ui/sagy";
import { TeamsHeroGraphic } from "./TeamsHeroGraphic";

/** Fixed-height hero visual — SVG squad diagram inside browser chrome */
export function TeamsHeroMockup() {
	return (
		<BrowserFrame
			title="Sagyboar Teams — your-project"
			className="flex h-full flex-col shadow-sagy-card"
			contentClassName="flex min-h-0 flex-1 flex-col bg-sagy-bg/60 bg-sagy-grid bg-[length:24px_24px]"
		>
			<div className="flex min-h-0 flex-1 items-center justify-center px-2 py-3 sm:px-3 sm:py-4">
				<TeamsHeroGraphic className="h-full w-full" />
			</div>
			<div className="shrink-0 border-t border-sagy-border px-3 py-2.5 sm:px-4">
				<StatusDot status="running" label="Squad active" />
			</div>
		</BrowserFrame>
	);
}
