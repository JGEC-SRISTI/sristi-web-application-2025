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
				className={`border-b-2 px-2.5 py-1.5 font-mono text-[9px] whitespace-nowrap transition-all sm:px-4 sm:py-3 sm:text-sm md:px-6 [@media(min-width:375px)]:px-3 [@media(min-width:375px)]:py-2 [@media(min-width:375px)]:text-[10px] [@media(min-width:425px)]:px-3.5 [@media(min-width:425px)]:py-2.5 [@media(min-width:425px)]:text-xs ${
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
