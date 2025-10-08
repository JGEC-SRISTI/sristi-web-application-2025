export type EventCategory = "solo" | "team";

export interface EventRegister {
	title: string;
	time: string;
	description: string;
	image: string;
	category: EventCategory | "";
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
	category: EventCategory | "";
	slug: string;
	date: string;
	event_lead: string;
	event_lead_contact: string;
	cost: number;
	brochure: string;
}
