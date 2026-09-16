"use client";

import {
	ScrollReveal,
	ScrollRevealItem,
} from "@/components/design-system/ScrollReveal";
import { SectionHeading } from "@/components/design-system/SectionHeading";
import { useReducedMotion } from "@/components/design-system/useReducedMotion";
import {
	pipelineContent,
	pipelineStages,
} from "@/components/home/data/home-content";
import BorderGlow from "@/components/ui/BorderGlow";
import { cn } from "@/lib/utils";

const PIPELINE_GLOW_COLORS = ["#A67B5B", "#FAF7F2", "#C4A484"];

function pipelineGlowProps(index: number, reducedMotion: boolean) {
	return {
		edgeSensitivity: 28,
		glowColor: "27 52 70",
		backgroundColor: "#0F0F12",
		borderRadius: 12,
		glowRadius: 28,
		glowIntensity: 1.45,
		coneSpread: 22,
		animated: !reducedMotion,
		animationDelay: index * 180,
		colors: PIPELINE_GLOW_COLORS,
		fillOpacity: 0.45,
	};
}

export function PipelineSection() {
	const reducedMotion = useReducedMotion();

	return (
		<ScrollReveal
			as="section"
			className="relative z-10 px-4 py-16 sm:px-6 sm:py-24"
			aria-label="Deployment pipeline"
			stagger
		>
			<div className="mx-auto max-w-6xl">
				<ScrollRevealItem>
					<SectionHeading
						align="center"
						eyebrow={pipelineContent.eyebrow}
						title={pipelineContent.title}
						titleHighlight={pipelineContent.titleHighlight}
						subline={pipelineContent.subline}
						className="mb-12 sm:mb-16"
					/>
				</ScrollRevealItem>

				<div className="relative hidden md:block">
					<div className="pointer-events-none absolute left-[10%] right-[10%] top-6">
						<div className="h-px w-full bg-sagy-heading/[0.1]" />
						{!reducedMotion && (
							<div className="absolute top-0 h-1.5 w-3 -translate-y-1/2 rounded-full bg-sagy-accent shadow-[0_0_12px_rgb(var(--sagy-accent)/0.8)] motion-safe:animate-pulse-travel" />
						)}
					</div>

					<ol className="relative grid grid-cols-5 gap-4 overflow-visible">
						{pipelineStages.map((stage, index) => {
							const Icon = stage.icon;
							const isAgent = stage.id === "agent";
							return (
								<li key={stage.id} className="flex h-full flex-col">
									<ScrollRevealItem className="flex h-full flex-col">
										<div
											className={cn(
												"relative z-10 mx-auto mb-6 flex size-12 items-center justify-center rounded-full border bg-sagy-bg",
												isAgent
													? "border-sagy-accent/50 motion-safe:animate-agent-pulse"
													: "border-sagy-border",
											)}
										>
											<Icon
												className={cn(
													"size-5",
													isAgent ? "text-sagy-accent" : "text-sagy-heading",
												)}
												strokeWidth={1.5}
											/>
										</div>
										<BorderGlow
											{...pipelineGlowProps(index, reducedMotion)}
											className="h-full min-h-0 [&_.border-glow-inner]:h-full [&_.border-glow-inner]:overflow-hidden"
										>
											<div className="flex h-full flex-col p-5 text-center">
												<p className="font-mono text-[10px] text-sagy-muted">
													{stage.n}
												</p>
												<p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-sagy-heading">
													{stage.label}
												</p>
												<p className="mt-2 flex-1 font-sans text-sm leading-relaxed text-sagy-body">
													{stage.description}
												</p>
												<span
													className={cn(
														"mt-4 inline-flex items-center justify-center gap-1.5 self-center rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider",
														isAgent
															? "border-sagy-accent/30 bg-sagy-accent/10 text-sagy-accent"
															: "border-sagy-border bg-sagy-heading/[0.03] text-sagy-muted",
													)}
												>
													<span
														className={cn(
															"size-1.5 rounded-full",
															isAgent
																? "bg-sagy-accent"
																: stage.id === "heal"
																	? "bg-sagy-success"
																	: "bg-sagy-idle",
														)}
													/>
													{stage.meta}
												</span>
											</div>
										</BorderGlow>
									</ScrollRevealItem>
								</li>
							);
						})}
					</ol>
				</div>

				<ol className="relative flex flex-col gap-3 overflow-visible md:hidden">
					{pipelineStages.map((stage, i) => {
						const Icon = stage.icon;
						const isAgent = stage.id === "agent";
						return (
							<li key={stage.id}>
								<ScrollRevealItem>
									<div className="relative">
										{i < pipelineStages.length - 1 && (
											<div
												className="absolute left-6 top-14 bottom-[-12px] w-px bg-sagy-heading/[0.08]"
												aria-hidden="true"
											/>
										)}
										<BorderGlow
											{...pipelineGlowProps(i, reducedMotion)}
											glowRadius={20}
											className="[&_.border-glow-inner]:overflow-hidden"
										>
											<div className="flex flex-1 items-start gap-4 p-4">
												<div
													className={cn(
														"flex size-12 shrink-0 items-center justify-center rounded-full border",
														isAgent
															? "border-sagy-accent/50 bg-sagy-accent/10 motion-safe:animate-agent-pulse"
															: "border-sagy-border bg-sagy-heading/[0.04]",
													)}
												>
													<Icon
														className={cn(
															"size-5",
															isAgent
																? "text-sagy-accent"
																: "text-sagy-heading",
														)}
														strokeWidth={1.5}
													/>
												</div>
												<div className="min-w-0 flex-1">
													<p className="font-mono text-[10px] text-sagy-muted">
														{stage.n} · {stage.label}
													</p>
													<p className="mt-1 font-sans text-sm leading-relaxed text-sagy-body">
														{stage.description}
													</p>
													<p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-sagy-muted">
														{stage.meta}
													</p>
												</div>
											</div>
										</BorderGlow>
									</div>
								</ScrollRevealItem>
							</li>
						);
					})}
				</ol>
			</div>
		</ScrollReveal>
	);
}
