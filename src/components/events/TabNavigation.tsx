export const TabNavigation = ({
	activeTab,
	onTabChange,
}: {
	activeTab: string;
	onTabChange: (tab: string) => void;
}) => (
	<div className="flex border-b border-green-400/20">
		{[
			{ id: "details", label: "MISSION_DETAILS" },
			{ id: "team_formation", label: "TEAM_FORMATION" },
			// { id: "location", label: "LOCATION_DATA" },
		].map((tab) => (
			<button
				key={tab.id}
				onClick={() => onTabChange(tab.id)}
				className={`border-b-2 px-6 py-3 font-mono text-sm transition-all ${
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
