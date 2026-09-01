import { cn } from "@/lib/utils";

type TeamsHeroGraphicProps = {
	className?: string;
};

/** Dashboard-centered layout — equal-width side columns, symmetric in 400px viewBox */
const VIEW_W = 400;
const GAP = 10;
const DASH_W = 172;
const SIDE_W = 98;

const DASH = {
	x: (VIEW_W - DASH_W) / 2,
	y: 48,
	w: DASH_W,
	h: 150,
};
const DEV = { x: DASH.x - GAP - SIDE_W, y: 62, w: SIDE_W, h: 136 };
const OPS = { x: DASH.x + DASH.w + GAP, y: 62, w: SIDE_W, h: 68 };

const CLUSTER_X = DEV.x;
const CLUSTER_W = OPS.x + OPS.w - DEV.x;

const DASH_CENTER_Y = DASH.y + DASH.h / 2;

const connectorsIn = [
	{
		id: "in1",
		d: `M${DEV.x + DEV.w} ${DASH_CENTER_Y} C${DEV.x + DEV.w + 6} ${DASH_CENTER_Y} ${DASH.x - 6} ${DASH_CENTER_Y} ${DASH.x} ${DASH_CENTER_Y}`,
		dur: "2.6s",
		begin: "0s",
	},
];

const connectorsOut = [
	{
		id: "out1",
		d: `M${DASH.x + DASH.w} ${DASH.y + 46} C${DASH.x + DASH.w + 6} ${DASH.y + 46} ${OPS.x - 6} ${OPS.y + 28} ${OPS.x} ${OPS.y + 28}`,
		dur: "2.6s",
		begin: "0.3s",
	},
	{
		id: "out2",
		d: `M${DASH.x + DASH.w} ${DASH.y + DASH.h - 46} C${DASH.x + DASH.w + 6} ${DASH.y + DASH.h - 46} ${OPS.x - 6} ${OPS.y + OPS.h + 14} ${OPS.x} ${OPS.y + OPS.h + 14}`,
		dur: "2.8s",
		begin: "0.7s",
	},
];

function opsCenterX() {
	return OPS.x + OPS.w / 2;
}

export function TeamsHeroGraphic({ className }: TeamsHeroGraphicProps) {
	const dashX = DASH.x;
	const dashRight = DASH.x + DASH.w;
	const DEV_PAD = 12;
	const devInnerX = DEV.x + DEV_PAD;
	const devRowW = DEV.w - DEV_PAD * 2;
	const DEV_ROW_H = 22;
	const opsCx = opsCenterX();
	const opsDevopsY = OPS.y;
	const opsQaY = OPS.y + OPS.h + 10;

	return (
		<svg
			viewBox="0 0 400 300"
			fill="none"
			role="img"
			aria-hidden="true"
			preserveAspectRatio="xMidYMid meet"
			className={cn("h-full w-full", className)}
		>
			<style>
				{`@media (prefers-reduced-motion: reduce){.teams-flow-dot{animation:none!important;}}`}
			</style>
			<defs>
				<linearGradient id="teams-flow-in" x1="0" y1="0" x2="1" y2="0">
					<stop offset="0%" stopColor="#60a5fa" stopOpacity="0.35" />
					<stop offset="100%" stopColor="#60a5fa" stopOpacity="0.9" />
				</linearGradient>
				<linearGradient id="teams-flow-out" x1="0" y1="0" x2="1" y2="0">
					<stop offset="0%" stopColor="#A67B5B" stopOpacity="0.9" />
					<stop offset="100%" stopColor="#C4A484" stopOpacity="0.35" />
				</linearGradient>
				<linearGradient id="teams-deploy" x1="0" y1="0" x2="1" y2="0">
					<stop offset="0%" stopColor="#3b82f6" />
					<stop offset="55%" stopColor="#A67B5B" />
					<stop offset="100%" stopColor="#C4A484" />
				</linearGradient>
				<radialGradient id="teams-glow" cx="50%" cy="42%" r="50%">
					<stop offset="0%" stopColor="#A67B5B" stopOpacity="0.22" />
					<stop offset="100%" stopColor="#A67B5B" stopOpacity="0" />
				</radialGradient>
			</defs>

			<ellipse cx="200" cy="118" rx="128" ry="88" fill="url(#teams-glow)" />

			<g fill="none" strokeWidth="2" strokeLinecap="round" opacity="0.85">
				{connectorsIn.map((c) => (
					<path key={c.id} id={c.id} d={c.d} stroke="url(#teams-flow-in)" />
				))}
				{connectorsOut.map((c) => (
					<path key={c.id} id={c.id} d={c.d} stroke="url(#teams-flow-out)" />
				))}
			</g>
			{[...connectorsIn, ...connectorsOut].map((c) => (
				<circle
					key={`${c.id}-dot`}
					r="3"
					fill={c.id.startsWith("in") ? "#60a5fa" : "#A67B5B"}
					className="teams-flow-dot"
				>
					<animateMotion dur={c.dur} begin={c.begin} repeatCount="indefinite">
						<mpath href={`#${c.id}`} />
					</animateMotion>
				</circle>
			))}

			{/* Developers */}
			<g>
				<rect
					x={DEV.x}
					y={DEV.y}
					width={DEV.w}
					height={DEV.h}
					rx="14"
					className="fill-card stroke-border"
					strokeWidth="1.5"
				/>
				<text
					x={devInnerX}
					y={DEV.y + 24}
					className="fill-foreground"
					style={{ font: "700 10px system-ui, sans-serif" }}
				>
					Developers
				</text>
				

				{[
					{ y: DEV.y + 40, tag: "FE", label: "Frontend" },
					{ y: DEV.y + 70, tag: "BE", label: "Backend" },
					{ y: DEV.y + 100, tag: "API", label: "APIs" },
				].map((row) => (
					<g key={row.tag}>
						<rect
							x={devInnerX}
							y={row.y}
							width={devRowW}
							height={DEV_ROW_H}
							rx="7"
							fill="rgba(96, 165, 250, 0.08)"
							stroke="rgba(96, 165, 250, 0.22)"
							strokeWidth="1"
						/>
						<circle
							cx={devInnerX + 11}
							cy={row.y + DEV_ROW_H / 2}
							r="7"
							fill="rgba(96, 165, 250, 0.15)"
						/>
						<text
							x={devInnerX + 11}
							y={row.y + DEV_ROW_H / 2 + 3}
							textAnchor="middle"
							fill="#3b82f6"
							style={{ font: "700 6px system-ui, sans-serif" }}
						>
							{row.tag}
						</text>
						<text
							x={devInnerX + 23}
							y={row.y + DEV_ROW_H / 2 + 3}
							className="fill-foreground"
							style={{ font: "600 7px system-ui, sans-serif" }}
						>
							{row.label}
						</text>
					</g>
				))}
			</g>

			{/* Deploy dashboard */}
			<g>
				<rect
					x={dashX}
					y={DASH.y}
					width={DASH.w}
					height={DASH.h}
					rx="16"
					className="fill-card stroke-border"
					strokeWidth="1.5"
				/>
				<line
					x1={dashX}
					y1={DASH.y + 26}
					x2={dashRight}
					y2={DASH.y + 26}
					className="stroke-border"
					strokeWidth="1.2"
				/>
				
				<circle cx={dashX + 16} cy={DASH.y + 13} r="4" fill="#f87171" />
				<circle cx={dashX + 30} cy={DASH.y + 13} r="4" fill="#fbbf24" />
				<circle cx={dashX + 44} cy={DASH.y + 13} r="4" fill="#34d399" />
				
				

				<text
					x={dashX + 16}
					y={DASH.y + 50}
					className="fill-foreground"
					style={{ font: "700 11px system-ui, sans-serif" }}
				>
					Deploy v2.4.1
				</text>
				<rect
					x={dashX + 16}
					y={DASH.y + 60}
					width={DASH.w - 32}
					height="9"
					rx="4.5"
					className="fill-muted-foreground/12"
				/>
				<rect
					x={dashX + 16}
					y={DASH.y + 60}
					width={DASH.w - 56}
					height="9"
					rx="4.5"
					fill="url(#teams-deploy)"
				>
					<animate
						attributeName="width"
						values={`${DASH.w - 88};${DASH.w - 32};${DASH.w - 88}`}
						dur="4s"
						repeatCount="indefinite"
					/>
				</rect>
				<text
					x={dashX + 16}
					y={DASH.y + 86}
					className="fill-emerald-600 dark:fill-emerald-400"
					style={{ font: "600 8px system-ui, sans-serif" }}
				>
					Rolling update in progress
				</text>

				<rect
					x={dashX + 16}
					y={DASH.y + 100}
					width={(DASH.w - 40) / 2}
					height="36"
					rx="10"
					className="fill-muted-foreground/5 stroke-border"
					strokeWidth="1"
				/>
				<text
					x={dashX + 26}
					y={DASH.y + 114}
					className="fill-muted-foreground"
					style={{ font: "500 7px system-ui, sans-serif" }}
				>
					CPU
				</text>
				<rect
					x={dashX + 26}
					y={DASH.y + 120}
					width={(DASH.w - 60) / 2}
					height="6"
					rx="3"
					className="fill-muted-foreground/15"
				/>
				<rect
					x={dashX + 26}
					y={DASH.y + 120}
					width={(DASH.w - 80) / 2}
					height="6"
					rx="3"
					fill="#3b82f6"
				/>

				<rect
					x={dashX + 24 + (DASH.w - 40) / 2}
					y={DASH.y + 100}
					width={(DASH.w - 40) / 2}
					height="36"
					rx="10"
					className="fill-muted-foreground/5 stroke-border"
					strokeWidth="1"
				/>
				<text
					x={dashX + 34 + (DASH.w - 40) / 2}
					y={DASH.y + 114}
					className="fill-muted-foreground"
					style={{ font: "500 7px system-ui, sans-serif" }}
				>
					Uptime
				</text>
				<rect
					x={dashX + 34 + (DASH.w - 40) / 2}
					y={DASH.y + 120}
					width={(DASH.w - 60) / 2}
					height="6"
					rx="3"
					className="fill-muted-foreground/15"
				/>
				<rect
					x={dashX + 34 + (DASH.w - 40) / 2}
					y={DASH.y + 120}
					width={(DASH.w - 68) / 2}
					height="6"
					rx="3"
					fill="#10b981"
				/>
			</g>

			{/* DevOps — stacked icon + centered text */}
			<g>
				<rect
					x={OPS.x}
					y={opsDevopsY}
					width={OPS.w}
					height={OPS.h}
					rx="14"
					className="fill-card stroke-border"
					strokeWidth="1.5"
				/>
				<circle
					cx={opsCx}
					cy={opsDevopsY + 22}
					r="13"
					fill="rgba(166, 123, 91, 0.12)"
					stroke="rgba(166, 123, 91, 0.35)"
					strokeWidth="1.2"
				/>
				<rect
					x={opsCx - 7}
					y={opsDevopsY + 16}
					width="14"
					height="3.5"
					rx="1"
					fill="#A67B5B"
				/>
				<rect
					x={opsCx - 7}
					y={opsDevopsY + 21}
					width="14"
					height="3.5"
					rx="1"
					fill="#A67B5B"
					opacity="0.7"
				/>
				<rect
					x={opsCx - 7}
					y={opsDevopsY + 26}
					width="14"
					height="3.5"
					rx="1"
					fill="#A67B5B"
					opacity="0.45"
				/>
				<text
					x={opsCx}
					y={opsDevopsY + 46}
					textAnchor="middle"
					className="fill-foreground"
					style={{ font: "700 9px system-ui, sans-serif" }}
				>
					DevOps
				</text>
				<text
					x={opsCx}
					y={opsDevopsY + 58}
					textAnchor="middle"
					className="fill-muted-foreground"
					style={{ font: "500 6px system-ui, sans-serif" }}
				>
					CI/CD · Infra
				</text>
			</g>

			{/* QA — stacked icon + centered text */}
			<g>
				<rect
					x={OPS.x}
					y={opsQaY}
					width={OPS.w}
					height={OPS.h}
					rx="14"
					className="fill-card stroke-border"
					strokeWidth="1.5"
				/>
				<circle
					cx={opsCx}
					cy={opsQaY + 22}
					r="13"
					fill="rgba(16, 185, 129, 0.1)"
					stroke="rgba(16, 185, 129, 0.32)"
					strokeWidth="1.2"
				/>
				<path
					d={`M${opsCx - 6} ${opsQaY + 22} l4 4 8 -8`}
					stroke="#10b981"
					strokeWidth="2"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
				<text
					x={opsCx}
					y={opsQaY + 46}
					textAnchor="middle"
					className="fill-foreground"
					style={{ font: "700 9px system-ui, sans-serif" }}
				>
					QA
				</text>
				<text
					x={opsCx}
					y={opsQaY + 58}
					textAnchor="middle"
					className="fill-muted-foreground"
					style={{ font: "500 6px system-ui, sans-serif" }}
				>
					Tests · Regression
				</text>
			</g>

			{/* Pipeline — same horizontal bounds as the card cluster */}
			<g>
				<rect
					x={CLUSTER_X}
					y="232"
					width={CLUSTER_W}
					height="40"
					rx="12"
					className="fill-card stroke-border"
					strokeWidth="1.2"
				/>
				{[
					{ x: CLUSTER_X + CLUSTER_W * 0.2, label: "Build", state: "done" as const },
					{ x: CLUSTER_X + CLUSTER_W * 0.5, label: "Deploy", state: "active" as const },
					{ x: CLUSTER_X + CLUSTER_W * 0.8, label: "Test", state: "pending" as const },
				].map((step, i, arr) => (
					<g key={step.label}>
						<circle
							cx={step.x}
							cy="252"
							r="8"
							fill={
								step.state === "done"
									? "#10b981"
									: step.state === "active"
										? "#A67B5B"
										: "transparent"
							}
							stroke={step.state === "pending" ? "currentColor" : "none"}
							className={step.state === "pending" ? "stroke-border" : undefined}
							strokeWidth={step.state === "pending" ? 1.5 : 0}
						>
							{step.state === "active" ? (
								<animate
									attributeName="opacity"
									values="0.55;1;0.55"
									dur="1.8s"
									repeatCount="indefinite"
								/>
							) : null}
						</circle>
						{step.state === "done" ? (
							<path
								d={`M${step.x - 3.5} 252 l2.5 2.5 5 -5`}
								stroke="#fff"
								strokeWidth="1.8"
								strokeLinecap="round"
								strokeLinejoin="round"
							/>
						) : null}
						<text
							x={step.x}
							y="266"
							textAnchor="middle"
							className="fill-muted-foreground"
							style={{ font: "600 8px system-ui, sans-serif" }}
						>
							{step.label}
						</text>
						{i < arr.length - 1 ? (
							<line
								x1={step.x + 14}
								y1="252"
								x2={arr[i + 1].x - 14}
								y2="252"
								stroke={step.state === "done" ? "#10b981" : "currentColor"}
								className={step.state === "done" ? undefined : "stroke-border"}
								strokeWidth="1.5"
								opacity={step.state === "done" ? 0.5 : 0.3}
							/>
						) : null}
					</g>
				))}
			</g>
		</svg>
	);
}
