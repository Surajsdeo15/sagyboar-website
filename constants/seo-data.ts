import { Sagyboar_BRAND_NAME } from "@/constants/branding";
import { homeFaqs } from "@/constants/home-faqs";
import { formatSolutionHeroPrice } from "@/lib/pricing";

export const SITE_URL = "https://sagyboar.space";
export const SITE_NAME = Sagyboar_BRAND_NAME;
/** Curated link index for LLM crawlers (llms.txt spec). */
export const LLMS_TXT_PATH = "/llms.txt";
/** Full product knowledge base for AI systems. */
export const LLMS_FULL_PATH = "/llms-full.txt";
/** Domain-named agent summary markdown. */
export const SAGYBOAR_SPACE_MD_PATH = "/sagyboar.space.md";
/** Legacy full KB path (backward compatibility). */
export const LLMS_LEGACY_FULL_PATH = "/Sagyboar.md";
/** Fallback static OG image. Pages use the dynamic /api/og generator. */
export const DEFAULT_OG_IMAGE = "/OG-Image.png";

/** ~155 chars — primary + secondary high-intent keywords */
export const SITE_DESCRIPTION =
	"AI-native DevOps platform for auto-healing deployments. Fully managed application hosting with zero cloud lock-in — the Heroku alternative you control.";

/** Base keywords applied site-wide (root metadata) */
export const SITE_KEYWORDS = [
	"Sagyboar",
	"AI native DevOps platform",
	"AI DevOps platform",
	"auto healing deployment platform",
	"auto-healing deployment",
	"fully managed application deployment platform",
	"Heroku alternative with zero cloud lock in",
	"Heroku alternative",
	"zero cloud lock-in",
	"managed cloud platform",
	"application deployment",
	"PaaS",
	"managed hosting",
	"CI/CD",
	"Docker deployment",
	"infrastructure monitoring",
	"AI error diagnosis",
	"self-healing infrastructure",
	"database management",
	"DevOps automation",
	"BYOC deployment",
];

/** High-intent keywords boosted on the homepage */
export const HOME_KEYWORDS = [
	"AI native DevOps platform",
	"auto healing deployment platform",
	"fully managed application deployment platform",
	"Heroku alternative with zero cloud lock in",
	"AI-powered DevOps control plane",
	"self-healing infrastructure",
	"zero vendor lock-in PaaS",
];

export type PageSeoEntry = {
	title: string;
	description: string;
	path: string;
	absoluteTitle?: boolean;
	noIndex?: boolean;
	/** Short, human label rendered on the generated OG image (defaults to title) */
	ogLabel?: string;
	/** Page-specific keywords merged with SITE_KEYWORDS */
	keywords?: readonly string[];
};

/** Single source of truth for static page SEO */
export const pageSeo = {
	home: {
		// 52 chars — primary keyword + brand
		title: "Sagyboar | AI-Native DevOps & Auto-Healing Deployment",
		// 158 chars
		description:
			"Deploy, monitor, and scale apps with zero cloud lock-in. Sagyboar is an AI-native DevOps platform that auto-heals deployments and fully manages your apps.",
		path: "/",
		absoluteTitle: true,
		ogLabel: "AI-Native DevOps Platform",
		keywords: HOME_KEYWORDS,
	},
	pricing: {
		title: "Pricing — AI DevOps Platform Plans",
		description:
			"Compare Indie and Team BYOC plans for Sagyboar — the AI-native DevOps and auto-healing deployment platform with zero cloud lock-in. Start free.",
		path: "/pricing",
		ogLabel: "Pricing",
		keywords: [
			"AI DevOps platform pricing",
			"managed DevOps plans",
			"Heroku alternative pricing",
		],
	},
	features: {
		title: "Features — Auto-Healing DevOps Platform",
		description:
			"Explore Sagyboar features: AI-native deployment, auto-healing, anomaly detection, monitoring, and fully managed application infrastructure.",
		path: "/features",
		ogLabel: "Features",
		keywords: [
			"auto healing deployment features",
			"AI DevOps features",
			"self-healing infrastructure",
		],
	},
	freeDeploy: {
		title: "Free Deployment — 3 Months Managed Hosting",
		description:
			"Deploy static sites, SPAs, or WordPress free for 3 months. One-click deploy with AI monitoring, health checks, and zero setup. No credit card required.",
		path: "/free-deploy",
		ogLabel: "Free Deploy",
		keywords: [
			"free website deployment",
			"free managed hosting",
			"WordPress deployment",
			"SPA hosting",
		],
	},
	contact: {
		title: "Contact Us",
		description:
			"Talk to the Sagyboar team about the AI-native DevOps platform, enterprise onboarding, pricing, and fully managed deployments.",
		path: "/contact",
		ogLabel: "Contact",
	},
	about: {
		title: "About Us — AI-Native DevOps Platform",
		description:
			"Meet Sagyboar — the mission, journey, and principles behind our AI-native DevOps and auto-healing deployment platform.",
		path: "/about",
		ogLabel: "About Us",
	},
	blog: {
		title: "Blog — AI-Native DevOps Insights",
		description:
			"Product updates, DevOps thinking, and how Sagyboar helps teams ship with AI-native deployment and auto-healing infrastructure.",
		path: "/blog",
		ogLabel: "Blog",
		keywords: [
			"AI DevOps blog",
			"auto-healing deployment",
			"managed DevOps insights",
		],
	},
	jobs: {
		title: "Careers & Open Positions",
		description:
			"Join Sagyboar and help teams ship faster with our AI-native DevOps platform and auto-healing deployment control plane.",
		path: "/jobs",
		ogLabel: "Careers",
	},
	partners: {
		title: "Partner Program — Refer, Resell, Co-Deliver",
		description:
			"Refer, resell, or co-deliver on an AI-native DevOps platform. We handle deploy, host, and 24/7 healing — you keep the client and the margin.",
		path: "/partners",
		ogLabel: "Partner Program",
		keywords: [
			"Sagyboar partner program",
			"white-label DevOps",
			"referral partner hosting",
			"agency DevOps partner",
		],
	},
	teams: {
		title: "Sagyboar Teams — Dev, DevOps & QA",
		description:
			"Get developers, DevOps, and QA for your startup — starting from one person or a full squad. Sagyboar Teams delivers end-to-end without in-house hiring.",
		path: "/teams",
		ogLabel: "Sagyboar Teams",
		keywords: [
			"development team for startups",
			"DevOps and QA team for startups",
			"affordable tech team for startups",
			"startup DevOps team",
			"startup development team",
		],
	},
	solutionsSideProjects: {
		title: "Side Projects — Deploy Without DevOps",
		description:
			`Indie Solo plan for solo developers and MVPs — managed VPS hosting, AI alerts with auto-tickets, email support, and bring-your-own-database from ${formatSolutionHeroPrice("sideProjects")}.`,
		path: "/solutions/side-projects",
		ogLabel: "Side Projects",
		keywords: [
			"managed deployment for side projects",
			"Heroku alternative for indie hackers",
		],
	},
	solutionsScaleUps: {
		title: "Scale-ups — Scale Without a Full DevOps Hire",
		description:
			`Team Starter BYOC for growing companies — up to 10 projects on your cloud, AI deployment, auto incident detection, and shared DevOps from ${formatSolutionHeroPrice("scaleUps")}.`,
		path: "/solutions/scale-ups",
		ogLabel: "Scale-ups",
		keywords: [
			"DevOps platform for scale-ups",
			"auto healing deployment for startups",
		],
	},
	solutionsOrganizations: {
		title: "Organizations — Fully Managed DevOps Platform",
		description:
			`Team Enterprise BYOC — up to 30 projects on your cloud, auto-heal, 8 agents, SSO, premium SLA, and dedicated technical contact from ${formatSolutionHeroPrice("organizations")}.`,
		path: "/solutions/organizations",
		ogLabel: "Organizations",
		keywords: [
			"fully managed application deployment platform",
			"enterprise DevOps platform",
		],
	},
	privacy: {
		title: "Privacy Policy",
		description:
			"How Sagyboar collects, uses, and protects your personal data on our AI-native DevOps platform.",
		path: "/privacy",
		ogLabel: "Privacy Policy",
	},
	termsOfService: {
		title: "Terms of Service",
		description:
			"Terms of Service for Sagyboar's AI-native DevOps and fully managed application deployment platform.",
		path: "/terms-of-service",
		ogLabel: "Terms of Service",
	},
	sla: {
		title: "Service Level Agreement",
		description:
			"Uptime, response times, backup policy, and service credits for Sagyboar Cloud Services by plan.",
		path: "/sla",
		ogLabel: "SLA",
	},
	watchIntro: {
		title: "Product Intro — Deploy, Monitor & Auto-Heal",
		description:
			"Watch the Sagyboar intro: a 22-second tour of AI-native DevOps, auto-healing deployments, and zero cloud lock-in.",
		path: "/watch/intro",
		ogLabel: "Product intro video",
	},
} as const satisfies Record<string, PageSeoEntry>;

export const organizationJsonLd = {
	"@context": "https://schema.org",
	"@type": "Organization",
	name: SITE_NAME,
	url: SITE_URL,
	logo: `${SITE_URL}/Sagyboar-logo.png`,
	description: SITE_DESCRIPTION,
	sameAs: [
		"https://github.com/sagyboar/sagyboar-website",
		"https://x.com/Sagyboar",
		"https://www.linkedin.com/company/sagyboar",
	],
};

export const websiteJsonLd = {
	"@context": "https://schema.org",
	"@type": "WebSite",
	name: SITE_NAME,
	url: SITE_URL,
	description: SITE_DESCRIPTION,
	potentialAction: {
		"@type": "SearchAction",
		target: `${SITE_URL}/features?q={search_term_string}`,
		"query-input": "required name=search_term_string",
	},
};

/** SoftwareApplication schema for rich results / entity understanding */
export const softwareApplicationJsonLd = {
	"@context": "https://schema.org",
	"@type": "SoftwareApplication",
	name: SITE_NAME,
	applicationCategory: "DeveloperApplication",
	operatingSystem: "Cloud, Web",
	url: SITE_URL,
	description: SITE_DESCRIPTION,
	offers: {
		"@type": "Offer",
		price: "0",
		priceCurrency: "USD",
		description: "Free tier available — fully managed application deployment",
	},
	featureList: [
		"AI Auto-Healing",
		"<60s Deployment",
		"24/7 AI Monitoring",
		"Zero Cloud Lock-in",
		"BYOC Deployment",
	],
};

/** Homepage FAQPage schema — kept in sync with constants/home-faqs.ts */
export const homeFaqJsonLd = {
	"@context": "https://schema.org",
	"@type": "FAQPage",
	mainEntity: homeFaqs.map((faq) => ({
		"@type": "Question",
		name: faq.question,
		acceptedAnswer: {
			"@type": "Answer",
			text: faq.answer,
		},
	})),
};

/**
 * Homepage GEO graph — Organization + SoftwareApplication + FAQPage.
 * FAQ answers are identical to the visible FAQ (constants/home-faqs.ts).
 */
export const homePageJsonLd = {
	"@context": "https://schema.org",
	"@graph": [
		{
			"@type": "Organization",
			"@id": `${SITE_URL}/#organization`,
			name: "Sagyboar",
			url: SITE_URL,
			logo: `${SITE_URL}/Sagyboar-logo.png`,
			description: SITE_DESCRIPTION,
			sameAs: [
				"https://github.com/sagyboar/sagyboar-website",
				"https://x.com/Sagyboar",
				"https://www.linkedin.com/company/sagyboar",
			],
		},
		{
			"@type": "SoftwareApplication",
			"@id": `${SITE_URL}/#software`,
			name: "Sagyboar",
			applicationCategory: "DeveloperApplication",
			operatingSystem: "Cloud, Web",
			url: SITE_URL,
			description: SITE_DESCRIPTION,
			offers: softwareApplicationJsonLd.offers,
			featureList: softwareApplicationJsonLd.featureList,
			publisher: { "@id": `${SITE_URL}/#organization` },
		},
		{
			"@type": "FAQPage",
			"@id": `${SITE_URL}/#faq`,
			mainEntity: homeFaqs.map((faq) => ({
				"@type": "Question",
				name: faq.question,
				acceptedAnswer: {
					"@type": "Answer",
					text: faq.answer,
				},
			})),
		},
	],
};
