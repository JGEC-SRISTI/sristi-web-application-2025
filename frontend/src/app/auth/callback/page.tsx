"use client";

import { supabase } from "@/lib/supabase/client";
import axios from "axios";
import { useRouter } from "next/navigation";
import React from "react";

function page() {
	const router = useRouter();

	React.useEffect(() => {
		const handelCallback = async () => {
			const { data, error } = await supabase.auth.getSession();

			if (error) {
				console.error("Error getting session from URL:", error.message);
				return;
			}

			axios
				.get("/api/v1/get-user", {
					headers: {
						Authorization: `Bearer ${data?.session?.access_token}`,
					},
				})
				.then((response) => {
					console.log("User data from /get-user:", response.data);
					if (response.data) {
						router.push("/");
					} else {
						router.push("/register");
					}
				})
				.catch((error) => {
					console.log("Session data:", data.session);
					console.log("data:", data);

					if (!data.session || !data.session.user) {
						router.push("/register");
						return;
					} else {
						axios
							.post("/api/v1/register-user", {
								session_id: data.session.user.id,
								email: data.session.user.email,
								name: data.session.user.user_metadata.full_name,
								profile_picture: data.session.user.user_metadata.avatar_url,
							})
							.then((response) => {
								console.log("User registration response:", response.data);
							})
							.catch((error) => {
								console.error("Error registering user:", error);
							});
						router.push("/");
					}
				});
		};

		const timer = setTimeout(async () => {
			await handelCallback();
		}, 1000);

		return () => clearTimeout(timer);
	}, []);

	return <div>Loading .......</div>;
}

export default page;
