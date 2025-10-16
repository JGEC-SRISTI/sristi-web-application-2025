export const EventHeader = ({
	title,
	categories,
	countdown,
	hasParticipated = false,
	onParticipateStatusClick,
}: {
	title: string;
	categories: { team?: string; event?: string };
	countdown?: string;
	hasParticipated?: boolean;
	onParticipateStatusClick?: () => void;
}) => (
	<div className="mb-8">
		<div className="mb-4 flex flex-wrap items-center justify-between gap-3">
			<div className="flex flex-wrap gap-3">
				{categories.team && (
					<span className="code-tag rounded-full border border-green-400/50 bg-green-400/10 px-3 py-1 text-xs font-bold text-green-300">
						{`[${categories.team}]`}
					</span>
				)}
				{categories.event && (
					<span className="code-tag rounded-full border border-cyan-400/50 bg-cyan-400/10 px-3 py-1 text-xs font-bold text-cyan-300">
						{`{${categories.event}}`}
					</span>
				)}
				{countdown && (
					<span className="code-tag rounded-full border border-yellow-400/50 bg-yellow-400/10 px-3 py-1 text-xs font-bold text-yellow-300">
						{`TIMER: ${countdown}`}
					</span>
				)}
			</div>

			{/* Participation Status Button - Right Side */}
			{hasParticipated && (
				<button
					onClick={onParticipateStatusClick}
					className="code-tag hover:glow rounded-full border border-emerald-400/50 bg-emerald-400/20 px-4 py-2 text-xs font-bold text-emerald-300 transition-all hover:shadow-lg hover:shadow-emerald-500/25"
				>
					✓ PARTICIPATING
				</button>
			)}
		</div>

		<h1 className="terminal-text glitch mb-2 text-3xl leading-tight font-bold text-green-300 md:text-4xl lg:text-5xl">
			{`> ${title}`}
		</h1>
	</div>
);
