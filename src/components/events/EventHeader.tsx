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
	<div className="xs:mb-8 mb-6">
		<div className="xs:mb-4 xs:gap-3 mb-3 flex flex-wrap items-center justify-between gap-2">
			<div className="xs:gap-3 flex flex-wrap gap-2">
				{categories.team && (
					<span className="code-tag xs:px-3 xs:text-xs rounded-full border border-green-400/50 bg-green-400/10 px-2 py-1 text-[10px] font-bold text-green-300">
						{`[${categories.team}]`}
					</span>
				)}
				{categories.event && (
					<span className="code-tag xs:px-3 xs:text-xs rounded-full border border-cyan-400/50 bg-cyan-400/10 px-2 py-1 text-[10px] font-bold text-cyan-300">
						{`{${categories.event}}`}
					</span>
				)}
				{countdown && (
					<span className="code-tag xs:px-3 xs:text-xs rounded-full border border-yellow-400/50 bg-yellow-400/10 px-2 py-1 text-[10px] font-bold text-yellow-300">
						{`TIMER: ${countdown}`}
					</span>
				)}
			</div>

			{/* Participation Status Button - Right Side */}
			{hasParticipated && (
				<button
					onClick={onParticipateStatusClick}
					className="code-tag hover:glow xs:px-4 xs:py-2 xs:text-xs rounded-full border border-emerald-400/50 bg-emerald-400/20 px-3 py-1.5 text-[10px] font-bold text-emerald-300 transition-all hover:shadow-lg hover:shadow-emerald-500/25"
				>
					✓ PARTICIPATING
				</button>
			)}
		</div>

		<h1 className="terminal-text glitch xs:text-2xl mb-2 text-xl leading-tight font-bold text-green-300 sm:text-3xl md:text-4xl lg:text-5xl">
			{`> ${title}`}
		</h1>
	</div>
);
