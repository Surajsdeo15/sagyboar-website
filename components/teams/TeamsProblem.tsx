import { ScrollReveal, ScrollRevealItem } from "@/components/design-system";
import { SectionHeading } from "@/components/ui/sagy";
import { spacing } from "@/lib/tokens";
import { cn } from "@/lib/utils";
import { teamsProblem } from "./teams-data";

export function TeamsProblem() {
	return (
		<ScrollReveal
			as="section"
			className={cn("border-b border-sagy-border", spacing.sectionY)}
			aria-label="The problem with hiring separately"
			stagger
		>
			<div className="mx-auto max-w-6xl px-4 sm:px-6">
				<ScrollRevealItem>
					<SectionHeading
						title={teamsProblem.title}
						titleHighlight={teamsProblem.titleHighlight}
						align="center"
						className="mx-auto"
					/>
				</ScrollRevealItem>
				<ScrollRevealItem>
					<p className="mx-auto mt-8 max-w-3xl text-center font-sans text-base leading-relaxed text-sagy-body sm:text-lg">
						{teamsProblem.body}
					</p>
				</ScrollRevealItem>
			</div>
		</ScrollReveal>
	);
}
