import { Calendar, Clock, IndianRupee, MapPin, UsersRound } from "lucide-react";
import { StatCard } from "./StatCard";

export const EventStats = ({
	date,
	time,
	size,
	category,
}: {
	date: string;
	time: string;
	size: number;
	category: string;
}) => (
	<div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
		<StatCard icon={<Calendar size={16} />} label="DATE" value={date} accent="green" />
		<StatCard icon={<Clock size={16} />} label="TIME" value={time} accent="cyan" />
		<StatCard
			icon={<UsersRound size={16} />}
			label="TEAM_SIZE"
			value={size > 0 ? `${size}` : "1"}
			accent="blue"
		/>
		<StatCard icon={<MapPin size={16} />} label="CATEGORY" value={category} accent="purple" />
	</div>
);
