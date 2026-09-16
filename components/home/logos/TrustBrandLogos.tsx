import type { ReactNode } from "react";

type MarkProps = {
	className?: string;
};

function GoogleMark({ className }: MarkProps) {
	return (
		<svg
			viewBox="0 0 24 24"
			xmlns="http://www.w3.org/2000/svg"
			className={className}
			aria-hidden="true"
		>
			<path
				fill="#4285F4"
				d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
			/>
			<path
				fill="#34A853"
				d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
			/>
			<path
				fill="#FBBC05"
				d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
			/>
			<path
				fill="#EA4335"
				d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
			/>
		</svg>
	);
}

function AppleMark({ className }: MarkProps) {
	return (
		<svg
			viewBox="0 0 24 24"
			xmlns="http://www.w3.org/2000/svg"
			className={className}
			aria-hidden="true"
		>
			<path
				fill="#FAF7F2"
				d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"
			/>
		</svg>
	);
}

function MicrosoftMark({ className }: MarkProps) {
	return (
		<svg
			viewBox="0 0 24 24"
			xmlns="http://www.w3.org/2000/svg"
			className={className}
			aria-hidden="true"
		>
			<path fill="#F25022" d="M1 1h10v10H1z" />
			<path fill="#7FBA00" d="M13 1h10v10H13z" />
			<path fill="#00A4EF" d="M1 13h10v10H1z" />
			<path fill="#FFB900" d="M13 13h10v10H13z" />
		</svg>
	);
}

function AmazonMark({ className }: MarkProps) {
	return (
		<svg
			viewBox="0 0 24 24"
			xmlns="http://www.w3.org/2000/svg"
			className={className}
			aria-hidden="true"
		>
			<path
				fill="#FF9900"
				d="M13.58 8.55c0 .76.05 1.31-.31 1.94-.37.66-.96 1.06-1.62 1.06-.9 0-1.42-.68-1.42-1.69 0-1.99 1.78-2.35 3.35-2.35v1.04zm3.36 4.5c-.2.18-.49.2-.71.07-1-.83-1.17-.96-1.72-1.58-.82.84-1.4 1.73-2.47 1.73-1.37 0-2.43-.84-2.43-2.52 0-1.32.72-2.21 1.74-2.65.89-.39 2.13-.46 3.08-.56v-.21c0-.39.03-.84-.2-1.17-.2-.3-.59-.43-.99-.43-.65 0-1.23.33-1.37.93-.03.13-.11.25-.24.26l-1.37-.15c-.11-.03-.24-.12-.21-.3.32-1.68 1.83-2.45 3.18-2.45.69 0 1.59.18 2.14.7.69.64.62 1.5.62 2.43v3.2c0 .96.4 1.38.77 1.9.13.18.16.4 0 .54-.41.34-1.14.94-1.55 1.28l.03-.02zm3.3.66c-2.6 1.52-6.37 2.33-9.63 2.33-4.55 0-8.65-1.68-11.75-4.48-.24-.22-.03-.52.27-.35 3.39 1.97 7.59 3.16 11.93 3.16 2.92 0 6.14-.61 9.09-1.86.45-.19.82.29.09.2z"
			/>
		</svg>
	);
}

function GithubMark({ className }: MarkProps) {
	return (
		<svg
			viewBox="0 0 24 24"
			xmlns="http://www.w3.org/2000/svg"
			className={className}
			aria-hidden="true"
		>
			<path
				fill="#FAF7F2"
				d="M12 .3C5.37.3 0 5.67 0 12.3c0 5.3 3.44 9.8 8.21 9.8.6 0 .82-.26.82-.58 0-.28-.01-1.04-.02-2.04-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.49 5.92.43.37.81 1.1.81 2.22 0 1.6-.01 2.89-.01 3.29 0 .32.22.69.83.57C20.56 22.09 24 17.59 24 12.3 24 5.67 18.63.3 12 .3z"
			/>
		</svg>
	);
}

function SlackMark({ className }: MarkProps) {
	return (
		<svg
			viewBox="0 0 24 24"
			xmlns="http://www.w3.org/2000/svg"
			className={className}
			aria-hidden="true"
		>
			<path
				fill="#E01E5A"
				d="M5.04 15.2a2.4 2.4 0 1 1-2.4-2.4h2.4v2.4zm1.2 0a2.4 2.4 0 1 1 4.8 0v6.04a2.4 2.4 0 1 1-4.8 0V15.2z"
			/>
			<path
				fill="#36C5F0"
				d="M8.84 5.04a2.4 2.4 0 1 1 2.4-2.4v2.4H8.84zm0 1.2a2.4 2.4 0 1 1 0 4.8H2.8a2.4 2.4 0 1 1 0-4.8h6.04z"
			/>
			<path
				fill="#2EB67D"
				d="M18.96 8.84a2.4 2.4 0 1 1 2.4 2.4h-2.4V8.84zm-1.2 0a2.4 2.4 0 1 1-4.8 0V2.8a2.4 2.4 0 1 1 4.8 0v6.04z"
			/>
			<path
				fill="#ECB22E"
				d="M15.16 18.96a2.4 2.4 0 1 1-2.4 2.4v-2.4h2.4zm0-1.2a2.4 2.4 0 1 1 0-4.8h6.04a2.4 2.4 0 1 1 0 4.8H15.16z"
			/>
		</svg>
	);
}

export const trustBrandMarks: Record<
	"google" | "apple" | "microsoft" | "amazon" | "github" | "slack",
	{ color: string; icon: (props: MarkProps) => ReactNode }
> = {
	google: { color: "#EA4335", icon: GoogleMark },
	apple: { color: "#FAF7F2", icon: AppleMark },
	microsoft: { color: "#00A4EF", icon: MicrosoftMark },
	amazon: { color: "#FF9900", icon: AmazonMark },
	github: { color: "#FAF7F2", icon: GithubMark },
	slack: { color: "#E01E5A", icon: SlackMark },
};
