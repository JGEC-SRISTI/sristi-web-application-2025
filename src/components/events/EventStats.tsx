import { Calendar, Clock, IndianRupee, MapPin } from "lucide-react";
import { StatCard } from "./StatCard";

export const EventStats = ({
	date,
	time,
	cost,
	category,
}: {
	date: string;
	time: string;
	cost: number;
	category: string;
}) => (
	<div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
		<StatCard icon={<Calendar size={16} />} label="DATE" value={date} accent="green" />
		<StatCard icon={<Clock size={16} />} label="TIME" value={time} accent="cyan" />
		<StatCard
			icon={<IndianRupee size={16} />}
			label="COST"
			value={cost > 0 ? `₹${cost}` : "FREE"}
			accent="yellow"
		/>
		<StatCard icon={<MapPin size={16} />} label="CATEGORY" value={category} accent="purple" />
	</div>
);
