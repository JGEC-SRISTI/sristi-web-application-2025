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
		className={`hover:glow rounded-lg border p-4 backdrop-blur-sm transition-all hover:scale-105 ${accent === "green" ? "border-green-400/30 bg-green-400/5" : ""} ${accent === "cyan" ? "border-cyan-400/30 bg-cyan-400/5" : ""} ${accent === "yellow" ? "border-yellow-400/30 bg-yellow-400/5" : ""} ${accent === "purple" ? "border-purple-400/30 bg-purple-400/5" : ""} `}
	>
		<div className="mb-2 flex items-center">
			<div className={`text-${accent}-400`}>{icon}</div>
			<span className="ml-2 text-xs text-gray-400">{label}</span>
		</div>
		<div className="font-mono text-sm font-bold text-white">{value}</div>
	</div>
);
