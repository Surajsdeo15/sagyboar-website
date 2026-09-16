import {
	ScrollReveal,
	ScrollRevealItem,
} from "@/components/design-system/ScrollReveal";
import { trustStrip } from "@/components/home/data/home-content";
import { trustBrandMarks } from "@/components/home/logos/TrustBrandLogos";

export function TrustStrip() {
	return (
		<ScrollReveal
			as="section"
			className="relative z-10 px-4 py-10 sm:px-6 sm:py-14"
			aria-label="Trusted by"
			stagger
		>
			<ul className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-10 gap-y-6 sm:gap-x-12 lg:gap-x-14">
				{trustStrip.logos.map((logo) => {
					const brand = trustBrandMarks[logo.mark];
					const Icon = brand.icon;

					return (
						<li key={logo.name}>
							<ScrollRevealItem>
								<span className="flex items-center gap-2.5">
									<Icon className="size-8 shrink-0 sm:size-9" />
									<span
										className="font-display text-xl font-semibold tracking-tight sm:text-2xl"
										style={{ color: brand.color }}
									>
										{logo.name}
									</span>
								</span>
							</ScrollRevealItem>
						</li>
					);
				})}
			</ul>
		</ScrollReveal>
	);
}
