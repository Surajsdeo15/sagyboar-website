/** Fixed background layers: glow + grain */
export function PageBackground() {
	return (
		<div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
			<div className="sagy-radial-glow" />
			<div className="sagy-grain-overlay" />
		</div>
	);
}
