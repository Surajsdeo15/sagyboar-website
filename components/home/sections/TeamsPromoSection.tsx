import {
	ScrollReveal,
	ScrollRevealItem,
} from "@/components/design-system/ScrollReveal";
import { GlowButton, SectionHeading } from "@/components/ui/sagy";
import Link from "next/link";

/** Homepage promo — links to the Sagyboar Teams offering */
export function TeamsPromoSection() {
	return (
		<ScrollReveal
			as="section"
			className="relative z-10 border-y border-sagy-border px-4 py-24 sm:px-6 sm:py-28"
			aria-label="Sagyboar Teams offering"
			stagger
		>
			<div className="mx-auto max-w-6xl">
				<ScrollRevealItem>
					<SectionHeading
						eyebrow="Need people, not just a platform?"
						title="Meet Sagyboar Teams"
						titleHighlight="Teams"
						subline="Developers, DevOps, and QA — one team, end-to-end. Start with one person or scale to a full squad that ships."
						align="center"
						className="mx-auto"
					/>
				</ScrollRevealItem>
				<ScrollRevealItem>
					<div className="mt-8 flex flex-wrap items-center justify-center gap-3">
						<GlowButton href="/teams">Explore our team offering</GlowButton>
						<GlowButton href="/contact" variant="ghost">
							Talk to us
						</GlowButton>
					</div>
				</ScrollRevealItem>
				<ScrollRevealItem>
					<p className="mx-auto mt-6 max-w-2xl text-center font-sans text-sm text-sagy-muted">
						Already comparing plans?{" "}
						<Link
							href="/pricing"
							className="text-sagy-accent underline-offset-4 hover:underline"
						>
							See pricing
						</Link>
					</p>
				</ScrollRevealItem>
			</div>
		</ScrollReveal>
	);
}
