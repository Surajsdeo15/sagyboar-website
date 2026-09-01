import { ScrollReveal, ScrollRevealItem } from "@/components/design-system";
import { GlowButton, SectionHeading } from "@/components/ui/sagy";
import { spacing } from "@/lib/tokens";
import { cn } from "@/lib/utils";
import { TeamsHeroMockup } from "./TeamsHeroMockup";
import { teamsHero } from "./teams-data";

export function TeamsHero() {
	return (
		<ScrollReveal
			as="section"
			className={cn(
				"relative border-b border-sagy-border",
				spacing.sectionYLarge,
			)}
			aria-label="Sagyboar Teams hero"
			stagger
		>
			<div className="mx-auto max-w-6xl px-4 sm:px-6">
				<div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
					<div>
						<ScrollRevealItem>
							<SectionHeading
								eyebrow={teamsHero.eyebrow}
								title={teamsHero.title}
								titleHighlight={teamsHero.titleHighlight}
								subline={teamsHero.subline}
								as="h1"
								size="hero"
							/>
						</ScrollRevealItem>
						<ScrollRevealItem>
							<div className="mt-10">
								<GlowButton href={teamsHero.primaryCta.href}>
									{teamsHero.primaryCta.label}
								</GlowButton>
							</div>
						</ScrollRevealItem>
					</div>

					<ScrollRevealItem>
						<div
							className="relative mx-auto aspect-[5/4] w-full max-w-lg lg:max-w-none"
							role="img"
							aria-label="Sagyboar Teams diagram showing developers, a DevOps engineer, and a QA tester connected to your project"
						>
							<div
								className="pointer-events-none absolute -inset-4 rounded-2xl bg-sagy-cta-glow opacity-40 blur-2xl"
								aria-hidden="true"
							/>
							<div className="absolute inset-0">
								<TeamsHeroMockup />
							</div>
						</div>
					</ScrollRevealItem>
				</div>
			</div>
		</ScrollReveal>
	);
}
