import { ScrollReveal, ScrollRevealItem } from "@/components/design-system";
import { Card, SectionHeading } from "@/components/ui/sagy";
import { spacing } from "@/lib/tokens";
import { cn } from "@/lib/utils";
import { teamBenefits } from "./teams-data";

export function TeamsWhy() {
	return (
		<ScrollReveal
			as="section"
			className={cn("border-b border-sagy-border", spacing.sectionY)}
			aria-label="Why Sagyboar Teams"
			stagger
		>
			<div className="mx-auto max-w-6xl px-4 sm:px-6">
				<ScrollRevealItem>
					<SectionHeading
						title="Why Sagyboar Teams"
						titleHighlight="Teams"
						subline="Everything you need from a full in-house squad — without the overhead."
						align="center"
						className="mx-auto"
					/>
				</ScrollRevealItem>

				<ul className="mt-14 grid gap-4 sm:grid-cols-2">
					{teamBenefits.map((benefit) => {
						const Icon = benefit.icon;

						return (
							<ScrollRevealItem key={benefit.title}>
								<li className="list-none">
									<Card spotlight tilt className="h-full">
										<div className="flex size-10 items-center justify-center rounded-lg border border-sagy-border bg-sagy-heading/[0.04]">
											<Icon
												className="size-4 text-sagy-body"
												strokeWidth={1.5}
												aria-hidden="true"
											/>
										</div>
										<h3 className="mt-4 font-sans text-base font-medium leading-snug text-sagy-heading">
											{benefit.title}
										</h3>
										<p className="mt-3 font-sans text-sm leading-relaxed text-sagy-body">
											{benefit.description}
										</p>
									</Card>
								</li>
							</ScrollRevealItem>
						);
					})}
				</ul>
			</div>
		</ScrollReveal>
	);
}
