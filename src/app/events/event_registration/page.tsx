"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { db } from "@/constatnts/db-details";
import { supabase } from "@/lib/supabase/client";
import { Loader2 } from "lucide-react";
import React, { useState } from "react";

type EventCategory = "solo" | "team";

interface EventRegister {
	title: string;
	time: string;
	description: string;
	image: string;
	category: EventCategory | "";
	// slug: string;
	event_lead: string;
	event_lead_contact: string;
	cost: number;
}

const EventRegister = () => {
	const [formData, setFormData] = useState<EventRegister>({
		title: "",
		time: "",
		description: "",
		image: "",
		category: "",
		// slug: "",
		event_lead: "",
		event_lead_contact: "",
		cost: 0,
	});
	const [isLoading, setIsLoading] = useState<boolean>(false);
	const [file, setFile] = useState<File | null>(null);
	const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
		const { name, value, type } = e.target;
		setFormData((prev) => ({
			...prev,
			[name]: type === "number" ? Number(value) : value,
		}));
	};
	async function uploadFile() {
		if (!file) {
			return null;
		}
		const filePath = `sristi-event/event_image-${formData.title}.png`;
		const { error } = await supabase.storage
			.from("recipt_images")
			.upload(filePath, file, { upsert: true });
		if (error) {
			console.log("Error uploading images", error);
			throw error;
		}
		const { data } = supabase.storage.from(db.tables.EVENT_IMAGES).getPublicUrl(filePath);
		return data.publicUrl || null;
	}
	const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		// console.log(file);
		setIsLoading(true);
		try {
			const PUBLIC_URL = await uploadFile();
			if (!PUBLIC_URL) {
				alert("Failed to upload receipt image.");
				throw new Error("Error Uplaoding image");
			}
			const { error } = await supabase.from(db.tables.EVENT_TABLE).insert([
				{
					title: formData.title,
					time: formData.time,
					description: formData.description,
					image: PUBLIC_URL,
					category: formData.category,
					// slug: formData.slug,
					event_lead: formData.event_lead,
					event_lead_contact: formData.event_lead_contact,
					cost: formData.cost,
				},
			]);
			if (error) {
				throw error;
			}
			alert("Submitted");
			setFormData({
				title: "",
				time: "",
				description: "",
				image: "",
				category: "",
				// slug: "",
				event_lead: "",
				event_lead_contact: "",
				cost: 0,
			});
			setFile(null);
		} catch (error) {
			alert("AN Errore oCCURED");
			console.log("error occured: ", error);
		} finally {
			setIsLoading(false);
		}
	};

	const eventDetailsArray: {
		type: string;
		name: keyof EventRegister;
		placeholder: string;
	}[] = [
		{ type: "text", name: "title", placeholder: "Enter the Event Title" },
		{ type: "datetime-local", name: "time", placeholder: "Select Date and Time" },
		{ type: "text", name: "description", placeholder: "Enter the Event Description" },
		{ type: "file", name: "image", placeholder: "Upload an Event Image" },
		// { type: "text", name: "slug", placeholder: "Enter the Slug (unique identifier)" },
		{ type: "text", name: "event_lead", placeholder: "Enter the Event Lead Name" },
		{
			type: "text",
			name: "event_lead_contact",
			placeholder: "Enter the Event Lead Contact Number",
		},
		{ type: "number", name: "cost", placeholder: "Enter the Participation Cost" },
	];

	return (
		<div className="from-muted/30 to-background flex min-h-screen justify-center bg-gradient-to-b py-10">
			<form
				onSubmit={handleSubmit}
				className="bg-card border-border w-full max-w-lg space-y-6 rounded-2xl border p-8 shadow-md"
			>
				<h2 className="mb-4 text-center text-2xl font-semibold">Event Registration</h2>
				{eventDetailsArray.map((item, i) => (
					<div key={i} className="flex flex-col space-y-2">
						<label
							htmlFor={item.name}
							className="text-foreground/80 text-sm font-medium capitalize"
						>
							{item.name.replaceAll("_", " ")}
						</label>
						<Input
							id={item.name}
							type={item.type}
							name={item.name}
							placeholder={item.placeholder}
							value={
								item.type === "file"
									? undefined
									: (formData[item.name]?.toString() ?? "")
							}
							onChange={
								item.name === "image"
									? (e) => setFile(e.target.files?.[0] || null)
									: handleChange
							}
							// required
							className="focus-visible:ring-primary focus-visible:ring-2"
						/>
					</div>
				))}
				<div className="flex flex-col space-y-2">
					<label className="text-foreground/80 text-sm font-medium capitalize">
						category
					</label>
					<Select
						value={formData.category}
						onValueChange={(val) =>
							setFormData((prev) => ({
								...prev,
								category: val as EventCategory,
							}))
						}
					>
						<SelectTrigger className="focus-visible:ring-primary focus-visible:ring-2">
							<SelectValue placeholder="Select the Category" />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value="solo">Solo</SelectItem>
							<SelectItem value="team">Team</SelectItem>
						</SelectContent>
					</Select>
				</div>
				<Button
					type="submit"
					className="bg-primary hover:bg-primary/90 mt-4 w-full text-white transition-all"
					disabled={isLoading}
				>
					{isLoading ? (
						<>
							<Loader2 className="mr-2 h-4 w-4 animate-spin" />
							Submitting...
						</>
					) : (
						"Submit"
					)}
				</Button>
			</form>
		</div>
	);
};

export default EventRegister;
