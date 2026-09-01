import { ScrollReveal, ScrollRevealItem } from "@/components/design-system";
import { Card, SectionHeading } from "@/components/ui/sagy";
import { spacing } from "@/lib/tokens";
import { cn } from "@/lib/utils";
import { teamSteps } from "./teams-data";

export function TeamsHowItWorks() {
	return (
		<ScrollReveal
			as="section"
			className={cn(
				"relative overflow-hidden border-b border-sagy-border bg-sagy-surface/40",
				spacing.sectionY,
			)}
			aria-label="How it works"
			stagger
		>
			<div
				className="pointer-events-none absolute inset-0 bg-sagy-grain opacity-[0.03] dark:opacity-[0.04]"
				aria-hidden="true"
			/>
			<div
				className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(166,123,91,0.08),transparent_70%)] dark:bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(166,123,91,0.12),transparent_70%)]"
				aria-hidden="true"
			/>

			<div className="relative mx-auto max-w-6xl px-4 sm:px-6">
				<ScrollRevealItem>
					<SectionHeading
						eyebrow="How it works"
						title="From requirement to production in three steps"
						titleHighlight="three steps"
						align="center"
						className="mx-auto"
					/>
				</ScrollRevealItem>

				<ol className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
					{teamSteps.map((item, index) => {
						const Icon = item.icon;

						return (
							<ScrollRevealItem key={item.step}>
								<li className="relative h-full list-none">
									<Card spotlight tilt className="h-full shadow-none">
										<div className="flex items-center justify-between">
											<div className="flex size-10 items-center justify-center rounded-lg border border-sagy-border bg-sagy-heading/[0.04]">
												<Icon
													className="size-4 text-sagy-accent"
													strokeWidth={1.5}
													aria-hidden="true"
												/>
											</div>
											<span className="font-mono text-xs uppercase tracking-[0.2em] text-sagy-accent">
												Step {item.step}
											</span>
										</div>
										<h3 className="mt-4 font-display text-xl uppercase tracking-tight text-sagy-heading">
											{item.title}
										</h3>
										<p className="mt-2 font-sans text-sm leading-relaxed text-sagy-body">
											{item.description}
										</p>
									</Card>
									{index < teamSteps.length - 1 && (
										<div
											className="pointer-events-none absolute -bottom-4 left-1/2 flex size-6 -translate-x-1/2 items-center justify-center font-mono text-sagy-muted md:-right-3 md:bottom-auto md:left-auto md:top-1/2 md:translate-x-0 md:-translate-y-1/2"
											aria-hidden="true"
										>
											<span className="md:hidden">↓</span>
											<span className="hidden md:inline">→</span>
										</div>
									)}
								</li>
							</ScrollRevealItem>
						);
					})}
				</ol>
			</div>
		</ScrollReveal>
	);
}
