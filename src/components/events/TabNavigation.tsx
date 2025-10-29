export const TabNavigation = ({
	activeTab,
	onTabChange,
}: {
	activeTab: string;
	onTabChange: (tab: string) => void;
}) => (
	<div className="flex overflow-x-auto border-b border-green-400/20">
		{[
			{ id: "details", label: "MISSION_DETAILS" },
			{ id: "team_formation", label: "TEAM_FORMATION" },
			// { id: "location", label: "LOCATION_DATA" },
		].map((tab) => (
			<button
				key={tab.id}
				onClick={() => onTabChange(tab.id)}
				className={`xs:px-4 xs:py-3 xs:text-xs border-b-2 px-3 py-2 font-mono text-[10px] whitespace-nowrap transition-all sm:px-6 sm:text-sm ${
					activeTab === tab.id
						? "border-green-400 bg-green-400/10 text-green-300"
						: "border-transparent text-green-400/60 hover:text-green-300"
				}`}
			>
				{`> ${tab.label}`}
			</button>
		))}
	</div>
);
