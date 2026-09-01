import { TeamsHero } from "@/components/teams/TeamsHero";
import { teamsServiceDescription } from "@/components/teams/teams-data";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageShell } from "@/components/ui/sagy";
import { pageSeo } from "@/constants/seo-data";
import { buildMetadata, buildServiceJsonLd } from "@/lib/seo";
import dynamic from "next/dynamic";

export const metadata = buildMetadata(pageSeo.teams);

const teamsServiceJsonLd = buildServiceJsonLd({
	name: "Sagyboar Teams",
	description: teamsServiceDescription,
	path: "/teams",
	serviceType: "Development Team",
});

const TeamsProblem = dynamic(
	() =>
		import("@/components/teams/TeamsProblem").then((mod) => mod.TeamsProblem),
	{ loading: () => null },
);

const TeamsSolution = dynamic(
	() =>
		import("@/components/teams/TeamsSolution").then((mod) => mod.TeamsSolution),
	{ loading: () => null },
);

const TeamsHowItWorks = dynamic(
	() =>
		import("@/components/teams/TeamsHowItWorks").then(
			(mod) => mod.TeamsHowItWorks,
		),
	{ loading: () => null },
);

const TeamsWhy = dynamic(
	() => import("@/components/teams/TeamsWhy").then((mod) => mod.TeamsWhy),
	{ loading: () => null },
);

const TeamsPricingCta = dynamic(
	() =>
		import("@/components/teams/TeamsPricingCta").then(
			(mod) => mod.TeamsPricingCta,
		),
	{ loading: () => null },
);

export default function TeamsPage() {
	return (
		<PageShell>
			<JsonLd data={teamsServiceJsonLd} />
			<TeamsHero />
			<TeamsProblem />
			<TeamsSolution />
			<TeamsHowItWorks />
			<TeamsWhy />
			<TeamsPricingCta />
		</PageShell>
	);
}
