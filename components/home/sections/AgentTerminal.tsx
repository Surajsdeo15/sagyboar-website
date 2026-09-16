"use client";

import { BrowserFrame } from "@/components/design-system/BrowserFrame";
import { useReducedMotion } from "@/components/design-system/useReducedMotion";
import {
	type TerminalLine,
	agentTerminalLines,
} from "@/components/home/data/home-content";
import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";

function formatTimestamp() {
	const now = new Date();
	return now.toTimeString().slice(0, 8);
}

function lineColor(type: TerminalLine["type"], glass = false) {
	switch (type) {
		case "success":
			return "text-sagy-success";
		case "error":
			return "text-sagy-error";
		case "info":
			return "text-sagy-accent";
		default:
			return glass ? "text-white/75" : "text-sagy-body";
	}
}

/** Live typewriter terminal that loops through agent log story */
export function AgentTerminal() {
	const [displayedLines, setDisplayedLines] = useState<
		{ line: TerminalLine; ts: string; charCount: number }[]
	>([]);
	const [lineIndex, setLineIndex] = useState(0);
	const [charIndex, setCharIndex] = useState(0);
	const reducedMotion = useReducedMotion();
	const containerRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (reducedMotion) {
			setDisplayedLines(
				agentTerminalLines.map((line) => ({
					line,
					ts: formatTimestamp(),
					charCount: line.text.length,
				})),
			);
			return;
		}

		const currentLine = agentTerminalLines[lineIndex];
		if (!currentLine) {
			const resetTimer = setTimeout(() => {
				setDisplayedLines([]);
				setLineIndex(0);
				setCharIndex(0);
			}, 2500);
			return () => clearTimeout(resetTimer);
		}

		if (charIndex === 0) {
			setDisplayedLines((prev) => [
				...prev,
				{ line: currentLine, ts: formatTimestamp(), charCount: 0 },
			]);
		}

		if (charIndex < currentLine.text.length) {
			const speed = currentLine.type === "error" ? 18 : 28;
			const timer = setTimeout(() => {
				setCharIndex((c) => c + 1);
				setDisplayedLines((prev) => {
					const next = [...prev];
					const last = next[next.length - 1];
					if (last) last.charCount = charIndex + 1;
					return next;
				});
			}, speed);
			return () => clearTimeout(timer);
		}

		const pause =
			currentLine.type === "error"
				? 1200
				: currentLine.type === "success"
					? 600
					: 400;
		const timer = setTimeout(() => {
			setLineIndex((i) => i + 1);
			setCharIndex(0);
		}, pause);
		return () => clearTimeout(timer);
	}, [lineIndex, charIndex, reducedMotion]);

	useEffect(() => {
		containerRef.current?.scrollTo({
			top: containerRef.current.scrollHeight,
			behavior: reducedMotion ? "auto" : "smooth",
		});
	}, [displayedLines, reducedMotion]);

	return (
		<BrowserFrame
			glass
			title="Sagyboar Agent // Live"
			className="rounded-[1.05rem]"
			contentClassName="min-h-[380px] sm:min-h-[480px] lg:min-h-[540px]"
		>
				<div
					ref={containerRef}
					className="max-h-[520px] overflow-y-auto p-4 font-mono text-xs leading-relaxed [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden sm:max-h-[620px] sm:p-5 sm:text-[13px]"
					role="log"
					aria-live="polite"
					aria-label="Live agent terminal output"
				>
					{displayedLines.map((entry, i) => (
						<div key={`${entry.ts}-${i}`} className="mb-1.5 flex gap-2">
							<span className="shrink-0 text-white/40">[{entry.ts}]</span>
							<span className={cn("break-all", lineColor(entry.line.type, true))}>
								{entry.line.text.slice(0, entry.charCount)}
							</span>
						</div>
					))}
					<span
						className="inline-block h-4 w-2 bg-sagy-accent motion-safe:animate-cursor-blink"
						aria-hidden="true"
					/>
				</div>
		</BrowserFrame>
	);
}
