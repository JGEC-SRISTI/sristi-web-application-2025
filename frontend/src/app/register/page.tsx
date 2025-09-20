"use client";

import React from "react";
import { signinWithGoogle } from "@/lib/signinWithGoogle";
import { supabase } from "@/lib/supabase/client";

const page = () => {
	const [val, setVal] = React.useState(true);

	React.useEffect(() => {
		supabase.auth.getSession().then(({ data, error }) => {
			console.log("Session Data : ", data);
			console.log("Error : ", error);

			if (data.session) {
				const user = data.session.user;
				setVal(false);
			}
		});

		setTimeout(() => {
			supabase.auth.signOut();
		}, 10000);
	}, []);

	return (
		val && (
			// <div className="gird-rows-1 grid min-h-screen grid-cols-1 place-content-center justify-items-center bg-transparent">
			<button
				onClick={() => {
					signinWithGoogle();
				}}
				className="w-xs rounded bg-blue-500 px-4 py-2 text-white"
			>
				Register
			</button>
			// </div>
		)
	);
};

export default page;
