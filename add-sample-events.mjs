#!/usr/bin/env node

/**
 * Script to add sample events to the database for testing team registration
 * Run this script to populate your events table with test data
 */

import { createClient } from "@supabase/supabase-js";
import { db } from "./src/constatnts/db-details.js";

// Load environment variables
import { config } from "dotenv";
config();

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey =
	process.env.NEXT_PUBLIC_SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
	console.error("❌ Missing Supabase environment variables!");
	console.error("Please check NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY");
	process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

// Sample events for team registration
const sampleEvents = [
	{
		title: "Web Development Challenge",
		description:
			"Build a full-stack web application using modern frameworks. Teams will compete to create the most innovative and functional web solution.",
		team_category: "team",
		team_size: 3,
		date: "2025-11-15",
		time: "10:00:00",
		cost: 500,
		event_category: "Technical",
		event_lead: "John Doe",
		event_lead_contact: "+91-9876543210",
	},
	{
		title: "Mobile App Innovation Contest",
		description:
			"Design and develop a mobile application that solves real-world problems. Focus on user experience and technical implementation.",
		team_category: "team",
		team_size: 4,
		date: "2025-11-20",
		time: "09:00:00",
		cost: 750,
		event_category: "Technical",
		event_lead: "Jane Smith",
		event_lead_contact: "+91-9876543211",
	},
	{
		title: "AI/ML Hackathon",
		description:
			"Leverage artificial intelligence and machine learning to create intelligent solutions. Showcase your data science skills.",
		team_category: "team",
		team_size: 2,
		date: "2025-11-25",
		time: "08:00:00",
		cost: 1000,
		event_category: "Technical",
		event_lead: "Alex Johnson",
		event_lead_contact: "+91-9876543212",
	},
	{
		title: "Robotics Competition",
		description:
			"Build and program autonomous robots to complete challenging tasks. Hardware and software integration challenge.",
		team_category: "team",
		team_size: 5,
		date: "2025-12-01",
		time: "11:00:00",
		cost: 1200,
		event_category: "Technical",
		event_lead: "Sarah Wilson",
		event_lead_contact: "+91-9876543213",
	},
	{
		title: "Cybersecurity Challenge",
		description:
			"Test your security skills in capture-the-flag style challenges. Protect systems and find vulnerabilities.",
		team_category: "team",
		team_size: 3,
		date: "2025-12-05",
		time: "14:00:00",
		cost: 600,
		event_category: "Technical",
		event_lead: "Mike Brown",
		event_lead_contact: "+91-9876543214",
	},
	{
		title: "UI/UX Design Sprint",
		description:
			"Create stunning user interfaces and exceptional user experiences. Focus on design thinking and prototyping.",
		team_category: "team",
		team_size: 2,
		date: "2025-12-08",
		time: "10:30:00",
		cost: 400,
		event_category: "Design",
		event_lead: "Emma Davis",
		event_lead_contact: "+91-9876543215",
	},
	{
		title: "Coding Marathon",
		description:
			"Individual coding competition with algorithmic challenges. Test your programming skills and problem-solving abilities.",
		team_category: "individual",
		team_size: 1,
		date: "2025-12-10",
		time: "09:00:00",
		cost: 200,
		event_category: "Technical",
		event_lead: "Chris Lee",
		event_lead_contact: "+91-9876543216",
	},
	{
		title: "Blockchain Innovation Lab",
		description:
			"Explore decentralized technologies and build blockchain-based solutions. Smart contracts and DApp development.",
		team_category: "team",
		team_size: 4,
		date: "2025-12-12",
		time: "13:00:00",
		cost: 900,
		event_category: "Technical",
		event_lead: "David Park",
		event_lead_contact: "+91-9876543217",
	},
];

async function addSampleEvents() {
	try {
		console.log("🚀 Adding sample events to database...");
		console.log(`📊 Total events to add: ${sampleEvents.length}`);

		// Check current events count
		const { data: existingEvents, error: countError } = await supabase
			.from(db.tables.EVENT_TABLE)
			.select("id", { count: "exact" });

		if (countError) {
			console.error("❌ Error checking existing events:", countError);
			return;
		}

		console.log(`📋 Current events in database: ${existingEvents?.length || 0}`);

		if (existingEvents && existingEvents.length > 0) {
			console.log("⚠️  Events already exist in database.");
			console.log("   Do you want to add more events? (This script will add new ones)");
			console.log("   If you want to replace all events, please clear the table first.");
		}

		// Add sample events
		const { data: insertedEvents, error: insertError } = await supabase
			.from(db.tables.EVENT_TABLE)
			.insert(sampleEvents)
			.select("id, title, team_category, team_size");

		if (insertError) {
			console.error("❌ Error inserting events:", insertError);
			console.error("Error details:", insertError.message);

			if (insertError.message.includes("duplicate key")) {
				console.log("💡 Some events may already exist. This is normal.");
			} else if (insertError.message.includes("violates not-null constraint")) {
				console.log("💡 Missing required fields. Check your database schema.");
			}
			return;
		}

		console.log("✅ Successfully added events!");
		console.log("📈 Events added:", insertedEvents?.length || 0);

		if (insertedEvents && insertedEvents.length > 0) {
			console.log("\n📋 Added Events Summary:");
			insertedEvents.forEach((event, index) => {
				console.log(`${index + 1}. ${event.title}`);
				console.log(`   - Category: ${event.team_category}`);
				console.log(`   - Team Size: ${event.team_size}`);
				console.log(`   - ID: ${event.id}`);
			});
		}

		// Verify by counting total events
		const { data: finalEvents, error: finalError } = await supabase
			.from(db.tables.EVENT_TABLE)
			.select("id", { count: "exact" });

		if (!finalError) {
			console.log(`\n🎯 Total events now in database: ${finalEvents?.length || 0}`);
		}

		console.log("\n🎉 Sample events added successfully!");
		console.log("👥 Teams can now register for these events.");
		console.log("🔗 Visit your team registration page to see the events.");
	} catch (error) {
		console.error("❌ Script error:", error);
		console.error("Stack:", error.stack);
	}
}

// Run the script
console.log("🎪 SRISTI Event Registration - Sample Data Setup");
console.log("===============================================");
addSampleEvents();
