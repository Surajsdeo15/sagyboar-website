import { FinalCTA } from "@/components/ui/sagy";
import { teamsPricingCta } from "./teams-data";

export function TeamsPricingCta() {
	return (
		<FinalCTA
			title={teamsPricingCta.title}
			titleHighlight={teamsPricingCta.titleHighlight}
			subline={teamsPricingCta.subline}
			primaryCta={teamsPricingCta.primaryCta}
			className="scroll-mt-28 pb-24"
		/>
	);
}
