"use client";

import { gsap } from "gsap";
import {
	useCallback,
	useEffect,
	useMemo,
	useRef,
	type CSSProperties,
} from "react";
import "./DotGrid.css";

type Dot = {
	cx: number;
	cy: number;
	xOffset: number;
	yOffset: number;
	_inertiaApplied: boolean;
};

type PointerState = {
	x: number;
	y: number;
	vx: number;
	vy: number;
	speed: number;
	lastTime: number;
	lastX: number;
	lastY: number;
};

export type DotGridProps = {
	dotSize?: number;
	gap?: number;
	baseColor?: string;
	activeColor?: string;
	proximity?: number;
	speedTrigger?: number;
	shockRadius?: number;
	shockStrength?: number;
	maxSpeed?: number;
	resistance?: number;
	returnDuration?: number;
	className?: string;
	style?: CSSProperties;
	/** Opacity at the canvas center. Pair with `edgeOpacity` for a radial fade. */
	centerOpacity?: number;
	/** Opacity at the canvas edges. Pair with `centerOpacity` for a radial fade. */
	edgeOpacity?: number;
};

const throttle = <T extends unknown[]>(
	func: (...args: T) => void,
	limit: number,
) => {
	let lastCall = 0;
	return (...args: T) => {
		const now = performance.now();
		if (now - lastCall >= limit) {
			lastCall = now;
			func(...args);
		}
	};
};

function parseColor(color: string) {
	const rgba = color.match(
		/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*(\d*\.?\d+))?\s*\)$/i,
	);
	if (rgba) {
		return {
			r: Number(rgba[1]),
			g: Number(rgba[2]),
			b: Number(rgba[3]),
			a: rgba[4] === undefined ? 1 : Number(rgba[4]),
		};
	}

	const hex = color.match(/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i);
	if (!hex) return { r: 0, g: 0, b: 0, a: 1 };
	return {
		r: Number.parseInt(hex[1], 16),
		g: Number.parseInt(hex[2], 16),
		b: Number.parseInt(hex[3], 16),
		a: 1,
	};
}

function applyInertia(
	dot: Dot,
	pushX: number,
	pushY: number,
	resistance: number,
	returnDuration: number,
) {
	gsap.killTweensOf(dot);
	const duration = Math.min(1.1, Math.max(0.22, resistance / 1500));
	gsap.to(dot, {
		xOffset: pushX,
		yOffset: pushY,
		duration,
		ease: "power3.out",
		onComplete: () => {
			gsap.to(dot, {
				xOffset: 0,
				yOffset: 0,
				duration: returnDuration,
				ease: "elastic.out(1,0.75)",
				onComplete: () => {
					dot._inertiaApplied = false;
				},
			});
		},
	});
}

export default function DotGrid({
	dotSize = 16,
	gap = 32,
	baseColor = "#5227FF",
	activeColor = "#5227FF",
	proximity = 150,
	speedTrigger = 100,
	shockRadius = 250,
	shockStrength = 5,
	maxSpeed = 5000,
	resistance = 750,
	returnDuration = 1.5,
	className = "",
	style,
	centerOpacity,
	edgeOpacity,
}: DotGridProps) {
	const wrapperRef = useRef<HTMLDivElement>(null);
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const dotsRef = useRef<Dot[]>([]);
	const pointerRef = useRef<PointerState>({
		x: 0,
		y: 0,
		vx: 0,
		vy: 0,
		speed: 0,
		lastTime: 0,
		lastX: 0,
		lastY: 0,
	});

	const baseRgb = useMemo(() => parseColor(baseColor), [baseColor]);
	const activeRgb = useMemo(() => parseColor(activeColor), [activeColor]);

	const circlePath = useMemo(() => {
		if (typeof window === "undefined" || !window.Path2D) return null;

		const p = new window.Path2D();
		p.arc(0, 0, dotSize / 2, 0, Math.PI * 2);
		return p;
	}, [dotSize]);

	const buildGrid = useCallback(() => {
		const wrap = wrapperRef.current;
		const canvas = canvasRef.current;
		if (!wrap || !canvas) return;

		const { width, height } = wrap.getBoundingClientRect();
		const dpr = window.devicePixelRatio || 1;

		canvas.width = width * dpr;
		canvas.height = height * dpr;
		canvas.style.width = `${width}px`;
		canvas.style.height = `${height}px`;
		const ctx = canvas.getContext("2d");
		if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

		const cols = Math.floor((width + gap) / (dotSize + gap));
		const rows = Math.floor((height + gap) / (dotSize + gap));
		const cell = dotSize + gap;

		const gridW = cell * cols - gap;
		const gridH = cell * rows - gap;

		const extraX = width - gridW;
		const extraY = height - gridH;

		const startX = extraX / 2 + dotSize / 2;
		const startY = extraY / 2 + dotSize / 2;

		const dots: Dot[] = [];
		for (let y = 0; y < rows; y++) {
			for (let x = 0; x < cols; x++) {
				const cx = startX + x * cell;
				const cy = startY + y * cell;
				dots.push({ cx, cy, xOffset: 0, yOffset: 0, _inertiaApplied: false });
			}
		}
		dotsRef.current = dots;
	}, [dotSize, gap]);

	useEffect(() => {
		if (!circlePath) return;

		let rafId = 0;
		const proxSq = proximity * proximity;

		const draw = () => {
			const canvas = canvasRef.current;
			if (!canvas) return;
			const ctx = canvas.getContext("2d");
			if (!ctx) return;
			ctx.clearRect(0, 0, canvas.width, canvas.height);

			const { x: px, y: py } = pointerRef.current;
			const dpr = window.devicePixelRatio || 1;
			const width = canvas.width / dpr;
			const height = canvas.height / dpr;
			const halfW = Math.max(width / 2, 1);
			const halfH = Math.max(height / 2, 1);
			const useRadialShade =
				centerOpacity !== undefined && edgeOpacity !== undefined;

			for (const dot of dotsRef.current) {
				const ox = dot.cx + dot.xOffset;
				const oy = dot.cy + dot.yOffset;
				const dx = dot.cx - px;
				const dy = dot.cy - py;
				const dsq = dx * dx + dy * dy;

				let shadeA = baseRgb.a;
				if (centerOpacity !== undefined && edgeOpacity !== undefined) {
					const nx = (dot.cx - halfW) / halfW;
					const ny = (dot.cy - halfH) / halfH;
					const t = Math.min(1, Math.hypot(nx, ny));
					shadeA = centerOpacity + (edgeOpacity - centerOpacity) * t;
				}

				let fill = `rgba(${baseRgb.r},${baseRgb.g},${baseRgb.b},${shadeA})`;
				if (dsq <= proxSq) {
					const dist = Math.sqrt(dsq);
					const t = 1 - dist / proximity;
					const r = Math.round(baseRgb.r + (activeRgb.r - baseRgb.r) * t);
					const g = Math.round(baseRgb.g + (activeRgb.g - baseRgb.g) * t);
					const b = Math.round(baseRgb.b + (activeRgb.b - baseRgb.b) * t);
					const a = useRadialShade
						? shadeA
						: baseRgb.a + (activeRgb.a - baseRgb.a) * t;
					fill = `rgba(${r},${g},${b},${a})`;
				}

				ctx.save();
				ctx.translate(ox, oy);
				ctx.fillStyle = fill;
				ctx.fill(circlePath);
				ctx.restore();
			}

			rafId = requestAnimationFrame(draw);
		};

		draw();
		return () => cancelAnimationFrame(rafId);
	}, [
		proximity,
		baseColor,
		activeRgb,
		baseRgb,
		circlePath,
		centerOpacity,
		edgeOpacity,
	]);

	useEffect(() => {
		buildGrid();
		let ro: ResizeObserver | null = null;
		if ("ResizeObserver" in window) {
			ro = new ResizeObserver(buildGrid);
			if (wrapperRef.current) ro.observe(wrapperRef.current);
		} else {
			window.addEventListener("resize", buildGrid);
		}
		return () => {
			if (ro) ro.disconnect();
			else window.removeEventListener("resize", buildGrid);
		};
	}, [buildGrid]);

	useEffect(() => {
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			return;
		}

		const onMove = (e: MouseEvent) => {
			const canvas = canvasRef.current;
			if (!canvas) return;

			const now = performance.now();
			const pr = pointerRef.current;
			const dt = pr.lastTime ? now - pr.lastTime : 16;
			const dx = e.clientX - pr.lastX;
			const dy = e.clientY - pr.lastY;
			let vx = (dx / dt) * 1000;
			let vy = (dy / dt) * 1000;
			let speed = Math.hypot(vx, vy);
			if (speed > maxSpeed) {
				const scale = maxSpeed / speed;
				vx *= scale;
				vy *= scale;
				speed = maxSpeed;
			}
			pr.lastTime = now;
			pr.lastX = e.clientX;
			pr.lastY = e.clientY;
			pr.vx = vx;
			pr.vy = vy;
			pr.speed = speed;

			const rect = canvas.getBoundingClientRect();
			pr.x = e.clientX - rect.left;
			pr.y = e.clientY - rect.top;

			for (const dot of dotsRef.current) {
				const dist = Math.hypot(dot.cx - pr.x, dot.cy - pr.y);
				if (speed > speedTrigger && dist < proximity && !dot._inertiaApplied) {
					dot._inertiaApplied = true;
					const pushX = dot.cx - pr.x + vx * 0.005;
					const pushY = dot.cy - pr.y + vy * 0.005;
					applyInertia(dot, pushX, pushY, resistance, returnDuration);
				}
			}
		};

		const onClick = (e: MouseEvent) => {
			const canvas = canvasRef.current;
			if (!canvas) return;
			const rect = canvas.getBoundingClientRect();
			const cx = e.clientX - rect.left;
			const cy = e.clientY - rect.top;
			for (const dot of dotsRef.current) {
				const dist = Math.hypot(dot.cx - cx, dot.cy - cy);
				if (dist < shockRadius && !dot._inertiaApplied) {
					dot._inertiaApplied = true;
					const falloff = Math.max(0, 1 - dist / shockRadius);
					const pushX = (dot.cx - cx) * shockStrength * falloff;
					const pushY = (dot.cy - cy) * shockStrength * falloff;
					applyInertia(dot, pushX, pushY, resistance, returnDuration);
				}
			}
		};

		const throttledMove = throttle(onMove, 50);
		window.addEventListener("mousemove", throttledMove, { passive: true });
		window.addEventListener("click", onClick);

		return () => {
			window.removeEventListener("mousemove", throttledMove);
			window.removeEventListener("click", onClick);
		};
	}, [
		maxSpeed,
		speedTrigger,
		proximity,
		resistance,
		returnDuration,
		shockRadius,
		shockStrength,
	]);

	return (
		<div className={`dot-grid ${className}`.trim()} style={style}>
			<div ref={wrapperRef} className="dot-grid__wrap">
				<canvas ref={canvasRef} className="dot-grid__canvas" />
			</div>
		</div>
	);
}
