"use client";

import { GlowButton } from "@/components/design-system/GlowButton";
import {
	ScrollReveal,
	ScrollRevealItem,
} from "@/components/design-system/ScrollReveal";
import { useReducedMotion } from "@/components/design-system/useReducedMotion";
import { heroContent } from "@/components/home/data/home-content";
import { AgentTerminal } from "@/components/home/sections/AgentTerminal";
import { TabScreen } from "@/components/home/sections/TabScreen";
import Orb from "@/components/ui/Orb";
import ShinyText from "@/components/ui/ShinyText";
import { Sagyboar_PORTAL_URL } from "@/constants/branding";
import { motion } from "framer-motion";

export function HeroSection() {
	const reducedMotion = useReducedMotion();
	const eyebrowYear = heroContent.eyebrow.match(/\[([^\]]+)\]/)?.[1];
	const eyebrowLabel = heroContent.eyebrow.replace(/\s*\[[^\]]*\]\s*$/, "");

	return (
		<ScrollReveal
			as="section"
			className="relative z-10 px-4 py-16 sm:px-6 sm:py-24 lg:py-28"
			aria-label="Hero"
			stagger
		>
			<div className="absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
				<Orb
					hue={220}
					hoverIntensity={0.72}
					rotateOnHover
					backgroundColor="#000000"
				/>
			</div>
			<div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center gap-12 text-center lg:gap-16">
				<div className="flex w-full max-w-3xl flex-col items-center gap-6">
					<ScrollRevealItem className="flex justify-center">
						<div className="hero-status-glass inline-flex w-fit items-center rounded-full p-1">
							<span className="hero-status-glass-chip inline-flex items-center gap-2 rounded-full px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-white">
								<span className="relative flex size-1.5" aria-hidden="true">
									{!reducedMotion && (
										<span className="absolute inset-0 rounded-full bg-red-500 opacity-75 motion-safe:animate-ping" />
									)}
									<span className="relative size-1.5 rounded-full bg-red-500 shadow-[0_0_8px_rgb(239_68_68/0.95)]" />
								</span>
								{eyebrowLabel}
							</span>
							{eyebrowYear && (
								<span className="px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-white/55">
									{eyebrowYear}
								</span>
							)}
						</div>
					</ScrollRevealItem>

					<ScrollRevealItem>
						<h1 className="font-display text-4xl uppercase leading-[0.92] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl">
							<span className="block">SHIP YOUR APP.</span>
							<span className="block">
								SKIP THE{" "}
								<ShinyText
									text={heroContent.headlineHighlight}
									color="#A67B5B"
									shineColor="#FAF7F2"
									speed={2.4}
									delay={0.8}
									spread={120}
									direction="left"
									className="font-display uppercase"
								/>
								.
								<span
									className="ml-1 inline-block h-[0.85em] w-[0.12em] translate-y-[0.05em] bg-sagy-accent motion-safe:animate-cursor-blink"
									aria-hidden="true"
								/>
							</span>
						</h1>
					</ScrollRevealItem>

					<ScrollRevealItem>
						<p className="mx-auto max-w-lg font-sans text-base leading-relaxed text-[#e1e1e1] sm:text-lg">
							{heroContent.subline}
						</p>
					</ScrollRevealItem>

					<ScrollRevealItem className="flex justify-center">
						<div className="flex flex-wrap items-center justify-center gap-3">
							<GlowButton href={Sagyboar_PORTAL_URL} external>
								{heroContent.cta}
							</GlowButton>
						</div>
					</ScrollRevealItem>

					<ScrollRevealItem className="flex justify-center">
						<div className="flex flex-wrap justify-center gap-2 pt-2">
							{heroContent.badges.map((badge) => (
								<span
									key={badge}
									className="hero-status-glass inline-flex w-fit items-center rounded-full p-0.5"
								>
									<span className="hero-status-glass-chip inline-flex items-center gap-2 rounded-full px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-white">
										<span className="relative flex size-1.5" aria-hidden="true">
											{!reducedMotion && (
												<span className="absolute inset-0 rounded-full bg-sagy-accent opacity-75 motion-safe:animate-ping" />
											)}
											<span className="relative size-1.5 rounded-full bg-sagy-accent shadow-[0_0_8px_rgb(var(--sagy-accent)/0.85)]" />
										</span>
										{badge}
									</span>
								</span>
							))}
						</div>
					</ScrollRevealItem>
				</div>

				<motion.div
					className="w-full max-w-6xl"
					{...(reducedMotion
						? {}
						: {
								initial: { opacity: 0, y: 32 },
								whileInView: { opacity: 1, y: 0 },
								viewport: { once: true },
								transition: {
									duration: 0.65,
									delay: 0.2,
									ease: [0.22, 1, 0.36, 1],
								},
							})}
				>
					<TabScreen>
						<AgentTerminal />
					</TabScreen>
				</motion.div>
			</div>
		</ScrollReveal>
	);
}
