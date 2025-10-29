export const StatCard = ({
	icon,
	label,
	value,
	accent,
}: {
	icon: React.ReactNode;
	label: string;
	value: string;
	accent: string;
}) => (
	<div
		className={`hover:glow rounded-lg border p-2.5 backdrop-blur-sm transition-all hover:scale-105 sm:p-4 [@media(min-width:375px)]:p-3 [@media(min-width:425px)]:p-3.5 ${accent === "green" ? "border-green-400/30 bg-green-400/5" : ""} ${accent === "cyan" ? "border-cyan-400/30 bg-cyan-400/5" : ""} ${accent === "blue" ? "border-blue-400/30 bg-blue-400/5" : ""} ${accent === "purple" ? "border-purple-400/30 bg-purple-400/5" : ""} `}
	>
		<div className="mb-1 flex items-center sm:mb-2 [@media(min-width:375px)]:mb-1.5 [@media(min-width:425px)]:mb-2">
			<div className={`text-${accent}-400`}>{icon}</div>
			<span className="ml-1.5 truncate text-[9px] text-gray-400 sm:ml-2 sm:text-xs [@media(min-width:375px)]:ml-1.5 [@media(min-width:375px)]:text-[10px] [@media(min-width:425px)]:ml-2 [@media(min-width:425px)]:text-xs">
				{label}
			</span>
		</div>
		<div className="truncate font-mono text-[11px] font-bold text-white sm:text-sm [@media(min-width:375px)]:text-xs [@media(min-width:425px)]:text-sm">
			{value}
		</div>
	</div>
);
