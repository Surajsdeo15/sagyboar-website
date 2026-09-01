import type { LucideIcon } from "lucide-react";
import {
	Bot,
	ClipboardList,
	Code2,
	DollarSign,
	FlaskConical,
	Rocket,
	Server,
	Users,
} from "lucide-react";

export const teamsHero = {
	eyebrow: "Sagyboar Teams",
	title: "Your Complete Tech Team, Without the Hiring Hassle",
	titleHighlight: "Without the Hiring Hassle",
	subline:
		"Developers, DevOps, and QA on your product — starting from one person or scaling to a full squad. One team, one process, end-to-end delivery without the hiring hassle.",
	primaryCta: { label: "Talk to Us", href: "/contact" },
} as const;

export const teamsProblem = {
	title: "Hiring is hard. Coordinating is harder.",
	titleHighlight: "harder.",
	body:
		"Most startups juggle separate developers, DevOps contractors, and QA freelancers — or pay agency markups for each lane. Handoffs get lost, timelines slip, and nobody owns the full path from code to production.",
} as const;

export type TeamRole = {
	title: string;
	description: string;
	icon: LucideIcon;
};

export const teamRoles: TeamRole[] = [
	{
		title: "Developers",
		description:
			"Developers on your stack — frontend, backend, and APIs — shipping features and fixes. Start with one, add more as the product grows.",
		icon: Code2,
	},
	{
		title: "DevOps Engineer",
		description:
			"DevOps engineers handle CI/CD, infrastructure, deploys, and keep environments healthy — bring them in when you need ops coverage.",
		icon: Server,
	},
	{
		title: "Tester",
		description:
			"QA engineers write test plans, run regression suites, and catch issues before your users do.",
		icon: FlaskConical,
	},
];

export type TeamStep = {
	step: string;
	title: string;
	description: string;
	icon: LucideIcon;
};

export const teamSteps: TeamStep[] = [
	{
		step: "01",
		title: "Share your requirement",
		description:
			"Tell us what you're building, your timeline, and where you need help — we scope it together.",
		icon: ClipboardList,
	},
	{
		step: "02",
		title: "Team gets assigned",
		description:
			"We assign the right mix of developers, DevOps, and QA for your scope — already aligned on tools and process.",
		icon: Users,
	},
	{
		step: "03",
		title: "We build, deploy & manage",
		description:
			"Your team ships code, runs pipelines, validates quality, and owns delivery end-to-end.",
		icon: Rocket,
	},
];

export type TeamBenefit = {
	title: string;
	description: string;
	icon: LucideIcon;
};

export const teamBenefits: TeamBenefit[] = [
	{
		title: "No separate hiring",
		description:
			"Skip job posts and onboarding cycles — get developers, DevOps, and QA ready to work on your product.",
		icon: Users,
	},
	{
		title: "AI automation + human expertise",
		description:
			"Our platform automates deploys, monitoring, and healing while your team focuses on building product.",
		icon: Bot,
	},
	{
		title: "Full ownership, code to production",
		description:
			"One team accountable for development, infrastructure, and quality — not a patchwork of vendors.",
		icon: Rocket,
	},
	{
		title: "Cost-effective vs in-house",
		description:
			"Fraction of the cost of full-time hires, with the flexibility to scale the squad up as you grow.",
		icon: DollarSign,
	},
];

export const teamsPricingCta = {
	title: "Ready to skip the hiring headache?",
	titleHighlight: "hiring headache?",
	subline:
		"Tell us what you're building — we'll scope the right mix of developers, DevOps, and QA for your project.",
	primaryCta: { label: "Book a call", href: "/contact" },
} as const;

export const teamsServiceDescription =
	"A flexible tech team — developers, DevOps engineers, and QA — starting from one person or scaling to a full squad. An affordable alternative to hiring in-house. End-to-end delivery from code to production.";
