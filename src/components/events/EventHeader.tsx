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
	<div className="mb-5 sm:mb-8 [@media(min-width:375px)]:mb-6 [@media(min-width:425px)]:mb-7">
		<div className="mb-2.5 flex flex-wrap items-center justify-between gap-1.5 sm:mb-4 sm:gap-3 [@media(min-width:375px)]:mb-3 [@media(min-width:375px)]:gap-2 [@media(min-width:425px)]:mb-3.5 [@media(min-width:425px)]:gap-2.5">
			<div className="flex flex-wrap gap-1.5 sm:gap-3 [@media(min-width:375px)]:gap-2 [@media(min-width:425px)]:gap-2.5">
				{categories.team && (
					<span className="code-tag rounded-full border border-green-400/50 bg-green-400/10 px-2 py-0.5 text-[9px] font-bold text-green-300 sm:px-3 sm:text-xs [@media(min-width:375px)]:px-2.5 [@media(min-width:375px)]:py-1 [@media(min-width:375px)]:text-[10px] [@media(min-width:425px)]:px-3 [@media(min-width:425px)]:py-1 [@media(min-width:425px)]:text-xs">
						{`[${categories.team}]`}
					</span>
				)}
				{categories.event && (
					<span className="code-tag rounded-full border border-cyan-400/50 bg-cyan-400/10 px-2 py-0.5 text-[9px] font-bold text-cyan-300 sm:px-3 sm:text-xs [@media(min-width:375px)]:px-2.5 [@media(min-width:375px)]:py-1 [@media(min-width:375px)]:text-[10px] [@media(min-width:425px)]:px-3 [@media(min-width:425px)]:py-1 [@media(min-width:425px)]:text-xs">
						{`{${categories.event}}`}
					</span>
				)}
				{countdown && (
					<span className="code-tag rounded-full border border-yellow-400/50 bg-yellow-400/10 px-2 py-0.5 text-[9px] font-bold text-yellow-300 sm:px-3 sm:text-xs [@media(min-width:375px)]:px-2.5 [@media(min-width:375px)]:py-1 [@media(min-width:375px)]:text-[10px] [@media(min-width:425px)]:px-3 [@media(min-width:425px)]:py-1 [@media(min-width:425px)]:text-xs">
						{`TIMER: ${countdown}`}
					</span>
				)}
			</div>

			{/* Participation Status Button - Right Side */}
			{hasParticipated && (
				<button
					onClick={onParticipateStatusClick}
					className="code-tag hover:glow rounded-full border border-emerald-400/50 bg-emerald-400/20 px-2.5 py-1 text-[9px] font-bold text-emerald-300 transition-all hover:shadow-lg hover:shadow-emerald-500/25 sm:px-4 sm:py-2 sm:text-xs [@media(min-width:375px)]:px-3 [@media(min-width:375px)]:py-1.5 [@media(min-width:375px)]:text-[10px] [@media(min-width:425px)]:px-3.5 [@media(min-width:425px)]:py-1.5 [@media(min-width:425px)]:text-xs"
				>
					✓ PARTICIPATING
				</button>
			)}
		</div>

		<h1 className="terminal-text glitch mb-2 text-lg leading-tight font-bold text-green-300 sm:text-3xl md:text-4xl lg:text-5xl [@media(min-width:375px)]:text-xl [@media(min-width:425px)]:text-2xl">
			{`> ${title}`}
		</h1>
	</div>
);
