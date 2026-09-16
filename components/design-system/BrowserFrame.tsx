import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type BrowserFrameProps = {
	title: string;
	children: ReactNode;
	className?: string;
	contentClassName?: string;
	glass?: boolean;
};

export function BrowserFrame({
	title,
	children,
	className,
	contentClassName,
	glass = false,
}: BrowserFrameProps) {
	return (
		<div
			className={cn(
				"relative overflow-hidden rounded-xl",
				glass
					? "hero-terminal-glass"
					: "border border-sagy-border bg-sagy-surface shadow-sagy-soft",
				className,
			)}
		>
			<div
				className={cn(
					"flex items-center gap-3 border-b px-4 py-3",
					glass
						? "border-white/10 bg-white/[0.05]"
						: "border-sagy-border bg-sagy-surface-elevated",
				)}
			>
				<div className="flex items-center gap-1.5" aria-hidden="true">
					<span className="size-2.5 rounded-full bg-[#FF5F57]" />
					<span className="size-2.5 rounded-full bg-[#FEBC2E]" />
					<span className="size-2.5 rounded-full bg-[#28C840]" />
				</div>
				<p
					className={cn(
						"flex-1 truncate text-center font-mono text-[11px] uppercase tracking-wider",
						glass ? "text-white/50" : "text-sagy-muted",
					)}
				>
					{title}
				</p>
				<div className="w-12" aria-hidden="true" />
			</div>
			<div className={cn("relative", contentClassName)}>{children}</div>
			{glass && <span className="hero-terminal-sheen" aria-hidden="true" />}
		</div>
	);
}
