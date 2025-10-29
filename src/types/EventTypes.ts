import { UUID } from "uuidv7";

export type TeamCategory = "solo" | "team";
export type EventCategory = "MISCELLANEOUS" | "TECHNICAL" | "CIVILIZED" | "MANAGERIAL" | "AUTOMATION" | "AERONAUTICAL" | "GAMIACS" | "ONSITE";

export interface EventRegister {
	title: string;
	time: string;
	description: string;
	image: string;
	team_category: TeamCategory | "";
	event_category: EventCategory | "MISCELLANEOUS";
	// slug: string;
	date: string;
	event_lead: string;
	event_lead_contact: string;
	cost: number;
	brochure: string;
	lead_id?: UUID;
	// min_team_size?: number;
	team_size?: number;
}

export interface Events {
	coverImage: any;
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
	lead_id: {
		id: UUID,
		name: string,
		phone: string,
		email: string | null,
	}
	min_team_size?: number;
	team_size?: number;
}
