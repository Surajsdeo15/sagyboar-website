import { GoogleAnalytics } from "@next/third-parties/google";
import clsx from "clsx";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import type { Metadata, Viewport } from "next";
import { Anton, Instrument_Serif } from "next/font/google";
import type { ReactNode } from "react";
import "@/public/styles/tailwind.css";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { JsonLd } from "@/components/seo/JsonLd";
import { ThemeProvider } from "@/components/theme-provider";
import { Sagyboar_LOGO_SRC } from "@/constants/branding";
import {
	LLMS_FULL_PATH,
	LLMS_LEGACY_FULL_PATH,
	LLMS_TXT_PATH,
	SAGYBOAR_SPACE_MD_PATH,
	SITE_DESCRIPTION,
	SITE_KEYWORDS,
	SITE_NAME,
	SITE_URL,
	organizationJsonLd,
	softwareApplicationJsonLd,
	websiteJsonLd,
} from "@/constants/seo-data";
import { ogImageUrl } from "@/lib/seo";

const DEFAULT_OG_IMAGE = ogImageUrl("AI-Native DevOps Platform");

const display = Anton({
	subsets: ["latin"],
	weight: "400",
	display: "swap",
	variable: "--font-display",
});

const instrumentSerif = Instrument_Serif({
	subsets: ["latin"],
	weight: "400",
	display: "swap",
	variable: "--font-serif",
});

export const viewport: Viewport = {
	width: "device-width",
	initialScale: 1,
	maximumScale: 5,
	colorScheme: "dark",
	themeColor: "#000000",
};

const ROOT_TITLE = `${SITE_NAME} | AI-Native DevOps & Auto-Healing Deployment`;

export const metadata: Metadata = {
	metadataBase: new URL(SITE_URL),
	title: {
		default: ROOT_TITLE,
		template: `%s | ${SITE_NAME}`,
	},
	description: SITE_DESCRIPTION,
	keywords: SITE_KEYWORDS,
	applicationName: SITE_NAME,
	manifest: "/site.webmanifest",
	alternates: {
		canonical: SITE_URL,
	},
	icons: {
		icon: [
			{ url: "/favicon.ico" },
			{ url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
			{ url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
			{ url: Sagyboar_LOGO_SRC, type: "image/svg+xml" },
		],
		apple: "/apple-touch-icon.png",
	},
	openGraph: {
		title: `${SITE_NAME} — AI-Native DevOps Platform`,
		description: SITE_DESCRIPTION,
		url: SITE_URL,
		siteName: SITE_NAME,
		images: [
			{
				url: DEFAULT_OG_IMAGE,
				width: 1200,
				height: 630,
				alt: `${SITE_NAME} — AI-Native DevOps Platform`,
			},
		],
		type: "website",
		locale: "en_US",
	},
	twitter: {
		card: "summary_large_image",
		title: `${SITE_NAME} — AI-Native DevOps Platform`,
		description: SITE_DESCRIPTION,
		images: [DEFAULT_OG_IMAGE],
	},
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			"max-image-preview": "large",
			"max-snippet": -1,
			"max-video-preview": -1,
		},
	},
	appleWebApp: {
		capable: true,
		title: SITE_NAME,
		statusBarStyle: "black-translucent",
	},
};

export default function RootLayout({ children }: { children: ReactNode }) {
	return (
		<html
			lang="en"
			className={clsx(
				"dark h-full scroll-smooth bg-black antialiased",
				GeistSans.variable,
				GeistMono.variable,
				display.variable,
				instrumentSerif.variable,
			)}
			suppressHydrationWarning
		>
			<head>
				<link rel="manifest" href="/site.webmanifest" />
				<link rel="llms-txt" href={LLMS_TXT_PATH} />
				<link
					rel="alternate"
					type="text/markdown"
					href={LLMS_FULL_PATH}
					title="Full product knowledge base"
				/>
				<link
					rel="alternate"
					type="text/markdown"
					href={SAGYBOAR_SPACE_MD_PATH}
					title="sagyboar.space agent summary"
				/>
				<link
					rel="alternate"
					type="text/markdown"
					href={LLMS_LEGACY_FULL_PATH}
					title="Legacy product knowledge base"
				/>
				<JsonLd
					data={[organizationJsonLd, websiteJsonLd, softwareApplicationJsonLd]}
				/>
				<script
					type="text/javascript"
					id="hs-script-loader"
					async
					defer
					src="//js-eu1.hs-scripts.com/147033433.js"
				/>
			</head>
			<body
				className={clsx(
					GeistSans.className,
					"min-h-full overflow-x-hidden font-sans",
				)}
				suppressHydrationWarning
			>
				<ThemeProvider>
					<GoogleAnalytics gaId="G-3YPQZXP48E" />
					<div className="flex min-h-full flex-col bg-sagy-bg">
						<SiteChrome>{children}</SiteChrome>
					</div>
				</ThemeProvider>
			</body>
		</html>
	);
}
