export type TeamCategory = "solo" | "team";
export type EventCategory = "miscellaneous" | "dev" | "hackathon" | "coding" | "robotics";

export interface EventRegister {
	title: string;
	time: string;
	description: string;
	image: string;
	team_category: TeamCategory | "";
	event_category: EventCategory | "miscellaneous";
	// slug: string;
	date: string;
	event_lead: string;
	event_lead_contact: string;
	cost: number;
	brochure: string;
}

export interface Events {
	id: string;
	title: string;
	time: string;
	description: string;
	image: string;
	team_category: TeamCategory | "";
	event_category: EventCategory | "miscellaneous";
	slug: string;
	date: string;
	event_lead: string;
	event_lead_contact: string;
	cost: number;
	brochure: string;
}
