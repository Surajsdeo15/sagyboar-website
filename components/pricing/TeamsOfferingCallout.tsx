import { GlowButton } from "@/components/design-system/GlowButton";
import Link from "next/link";

/** Pricing page callout linking to Sagyboar Teams */
export function TeamsOfferingCallout() {
	return (
		<aside
			className="sagy-spotlight relative overflow-hidden rounded-2xl border border-sagy-accent/20 bg-sagy-surface px-6 py-10 sm:px-10 sm:py-12"
			aria-label="Sagyboar Teams offering"
		>
			<div
				className="pointer-events-none absolute inset-0 bg-sagy-cta-glow opacity-60"
				aria-hidden="true"
			/>
			<div className="relative z-10 mx-auto max-w-3xl text-center">
				<p className="font-mono text-xs uppercase tracking-[0.2em] text-sagy-muted">
					Need a full squad?
				</p>
				<h2 className="mt-3 font-display text-2xl uppercase tracking-tight text-sagy-heading sm:text-3xl">
					Sagyboar{" "}
					<span className="text-sagy-accent">Teams</span>
				</h2>
				<p className="mx-auto mt-4 max-w-2xl font-sans text-base leading-relaxed text-sagy-body">
					Platform plans cover infrastructure — but some projects need a
					developers, DevOps, and QA on the ground.{" "}
					<Link
						href="/teams"
						className="font-medium text-sagy-accent underline-offset-4 hover:underline"
					>
						Explore our team offering
					</Link>{" "}
					for an affordable alternative to hiring in-house.
				</p>
				<div className="mt-6 flex flex-wrap items-center justify-center gap-3">
					<GlowButton href="/teams">View Sagyboar Teams</GlowButton>
					<GlowButton href="/contact" variant="ghost">
						Book a call
					</GlowButton>
				</div>
			</div>
		</aside>
	);
}
