import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function TabScreen({
	children,
	className,
}: {
	children: ReactNode;
	className?: string;
}) {
	return (
		<figure className={cn("tab-screen mx-auto w-full", className)}>
			<div className="tab-screen-body">
				<span className="tab-screen-camera" aria-hidden="true" />
				<div className="tab-screen-display">{children}</div>
				<span className="tab-screen-home" aria-hidden="true" />
			</div>
			<figcaption className="sr-only">
				Sagyboar agent terminal on a glass tablet
			</figcaption>
		</figure>
	);
}
