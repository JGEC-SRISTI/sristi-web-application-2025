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
import { TeamCategory, EventCategory } from "@/types/EventTypes";
import type { EventRegister } from "@/types/EventTypes";
import { Loader2 } from "lucide-react";
import React, { useState } from "react";

const eventCategoryArr = [
	"MISCELLANEOUS",
	"TECHNICAL",
	"CIVILIZED",
	"MANAGERIAL",
	"AUTOMATION",
	"AERONAUTICAL",
	"GAMIACS",
	"ONSITE",
];

const EventRegister = () => {
	const [formData, setFormData] = useState<EventRegister>({
		title: "",
		time: "",
		description: "",
		image: "",
		team_category: "",
		// slug: "",
		event_lead: "",
		event_lead_contact: "",
		cost: 0,
		brochure: "",
		date: "",
		event_category: "MISCELLANEOUS",
		// min_team_size: 1,
		team_size: 1,
	});
	const [isLoading, setIsLoading] = useState<boolean>(false);
	const [file, setFile] = useState<File | null>(null);
	const [brochure, setBrochure] = useState<File | null>(null);
	const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
		const { name, value, type } = e.target;
		setFormData((prev) => ({
			...prev,
			[name]: type === "number" ? Number(value) : value,
		}));
	};

	async function uploadFile() {
		console.log("FILE:", file);
		console.log("BROCHURE:", brochure);

		if (!file) {
			alert("Please upload an event image!");
			return;
		}
		if (!brochure) {
			alert("Please upload a brochure (PDF)!");
			return;
		}

		if (file && file.size > 5 * 1024 * 1024) {
			// 5 MB
			alert("Image file too large!");
			return;
		}
		if (brochure && (!brochure.name.endsWith(".pdf") || brochure.size > 10 * 1024 * 1024)) {
			alert("Brochure must be a PDF file under 10MB!");
			return;
		}
		const safeTitle = formData.title
			.trim()
			.replace(/\s+/g, "_")
			.replace(/[^\w\-]/g, "");
		const filePath = `event-images/event_image-${safeTitle}.png`;
		const brochurePath = `event-brochures/event_brochure-${safeTitle}.pdf`;
		console.log(filePath);
		const { error: ImageUploadErr } = await supabase.storage
			.from(db.tables.EVENT_IMAGES)
			.upload(filePath, file, { upsert: true });
		if (ImageUploadErr) {
			console.log("Error uploading images", ImageUploadErr);
			throw ImageUploadErr;
		}

		const { error: BrochureUploadErr } = await supabase.storage
			.from(db.tables.EVENT_BROCHURE)
			.upload(brochurePath, brochure, { upsert: true });

		if (BrochureUploadErr) {
			console.log("Error uploading Brochure", BrochureUploadErr);
			throw BrochureUploadErr;
		}
		const { data: ImageData } = supabase.storage
			.from(db.tables.EVENT_IMAGES)
			.getPublicUrl(filePath);
		const { data: BrochureData } = supabase.storage
			.from(db.tables.EVENT_BROCHURE)
			.getPublicUrl(brochurePath);
		return {
			imageUrl: ImageData?.publicUrl ?? null,
			brochure: BrochureData?.publicUrl ?? null,
		};
	}
	const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		// console.log(file);
		setIsLoading(true);
		try {
			const PUBLIC_URL = await uploadFile();
			if (!PUBLIC_URL) {
				console.log(PUBLIC_URL);
				alert("Failed to upload ");
				throw new Error("Error Uplaoding Info to Bucket");
			}
			// console.log(db.tables.LEADS_USERS_TABLE);
			const { data: leadData, error: leadError } = await supabase
				.from(db.tables.LEADS_USERS_TABLE)
				.select("*")
				.eq("name", formData.event_lead)
				.single();
			// console.log(leadData);
			if (leadError) {
				console.error("Error fetching lead:", leadError);
				return;
			}
			const { error } = await supabase.from(db.tables.EVENT_TABLE).insert([
				{
					title: formData.title,
					time: formData.time,
					description: formData.description,
					image: PUBLIC_URL.imageUrl,
					team_category: formData.team_category,
					// slug: formData.slug,
					event_category: formData.event_category,
					event_lead: formData.event_lead,
					event_lead_contact: formData.event_lead_contact,
					// min_team_size: formData.min_team_size || 1,
					cost: formData.cost,
					date: formData.date,
					brochure: PUBLIC_URL.brochure,
					team_size: formData.team_size || 1,
					lead_id: leadData.id,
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
				team_category: "",
				// slug: "",
				event_lead: "",
				event_lead_contact: "",
				cost: 0,
				brochure: "",
				date: "",
				event_category: "MISCELLANEOUS",
				// min_team_size: 1,
				team_size: 1,
			});
			setFile(null);
			setBrochure(null);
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
		{ type: "date", name: "date", placeholder: "Select Date" },
		{ type: "time", name: "time", placeholder: "Select Time" },
		// { type: "number", name: "min_team_size", placeholder: "Select Minimum Team Size" },
		{ type: "text", name: "team_size", placeholder: "Select Maximum Team Size" },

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
		{
			type: "file",
			name: "brochure",
			placeholder: "Upload an Event Brochure(Only PDF of Size<= 10MB)",
		},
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
						{item.type === "file" ? (
							<input
								id={item.name}
								type="file"
								accept={item.name === "brochure" ? "application/pdf" : "image/*"}
								name={item.name}
								onChange={(e) => {
									const selectedFile = e.target.files?.[0] || null;
									if (item.name === "image") setFile(selectedFile);
									else if (item.name === "brochure") setBrochure(selectedFile);
								}}
								className="focus-visible:ring-primary rounded-md border px-3 py-2 focus-visible:ring-2"
							/>
						) : (
							<Input
								id={item.name}
								type={item.type}
								name={item.name}
								placeholder={item.placeholder}
								value={formData[item.name]?.toString() ?? ""}
								onChange={handleChange}
								className="focus-visible:ring-primary bg-gray-600 focus-visible:ring-2"
							/>
						)}
					</div>
				))}
				<div className="flex flex-col space-y-2">
					<label className="text-foreground/80 text-sm font-medium capitalize">
						Team Category
					</label>
					<Select
						value={formData.team_category}
						onValueChange={(val) =>
							setFormData((prev) => ({
								...prev,
								team_category: val as TeamCategory,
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
				<div className="flex flex-col space-y-2">
					<label className="text-foreground/80 text-sm font-medium capitalize">
						Event Category
					</label>
					<Select
						value={formData.event_category}
						onValueChange={(val) =>
							setFormData((prev) => ({
								...prev,
								event_category: val as EventCategory,
							}))
						}
					>
						<SelectTrigger className="focus-visible:ring-primary focus-visible:ring-2">
							<SelectValue placeholder="Select the Category" />
						</SelectTrigger>
						<SelectContent>
							{eventCategoryArr.map((item, i) => (
								<SelectItem key={i} value={item}>
									{item}
								</SelectItem>
							))}
						</SelectContent>
					</Select>
				</div>
				<Button
					type="submit"
					className="bg-primary hover:bg-primary/90 mt-4 w-full text-black transition-all"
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
