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
		className={`hover:glow xs:p-4 rounded-lg border p-3 backdrop-blur-sm transition-all hover:scale-105 ${accent === "green" ? "border-green-400/30 bg-green-400/5" : ""} ${accent === "cyan" ? "border-cyan-400/30 bg-cyan-400/5" : ""} ${accent === "blue" ? "border-blue-400/30 bg-blue-400/5" : ""} ${accent === "purple" ? "border-purple-400/30 bg-purple-400/5" : ""} `}
	>
		<div className="xs:mb-2 mb-1.5 flex items-center">
			<div className={`text-${accent}-400`}>{icon}</div>
			<span className="xs:ml-2 xs:text-xs ml-1.5 truncate text-[10px] text-gray-400">
				{label}
			</span>
		</div>
		<div className="xs:text-sm truncate font-mono text-xs font-bold text-white">{value}</div>
	</div>
);
