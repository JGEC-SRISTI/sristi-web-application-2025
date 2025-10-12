export const MatrixBackground = ({
	mousePosition,
}: {
	mousePosition: { x: number; y: number };
}) => (
	<>
		<div className="fixed inset-0 z-0 bg-black">
			<div className="matrix-rain-visible"></div>
			<div
				className="absolute h-96 w-96 rounded-full bg-green-400/30 blur-3xl transition-transform duration-150"
				style={{
					transform: `translate(${mousePosition.x - 192}px, ${mousePosition.y - 192}px)`,
				}}
			/>
		</div>
		<div className="scanlines-visible pointer-events-none fixed inset-0 z-1"></div>
	</>
);
