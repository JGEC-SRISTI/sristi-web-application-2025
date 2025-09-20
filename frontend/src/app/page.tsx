"use client";

import { supabase } from "@/lib/supabase/client";
import React from "react";

const Homepage: React.FC = () => {
	React.useEffect(() => {
		// Any client-side logic can go here
		console.log("Homepage loaded");
		supabase.auth.getSession().then(({ data, error }) => {
			if (error) {
				console.error("Error getting session:", error.message);
			} else {
				console.log("Session data:", data);
				// return data;
			}
		});
	}, []);

	return <div>This is the Home page</div>;
};

export default Homepage;
