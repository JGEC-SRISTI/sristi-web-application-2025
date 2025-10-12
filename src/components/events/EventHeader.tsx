export const EventHeader = ({
	title,
	categories,
	countdown,
}: {
	title: string;
	categories: { team?: string; event?: string };
	countdown?: string;
}) => (
	<div className="mb-8">
		<div className="mb-4 flex flex-wrap gap-3">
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

		<h1 className="terminal-text glitch mb-2 text-3xl leading-tight font-bold text-green-300 md:text-4xl lg:text-5xl">
			{`> ${title}`}
		</h1>

		<div className="h-1 w-20 rounded-full bg-gradient-to-r from-green-400 to-cyan-400"></div>
	</div>
);
