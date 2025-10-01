"use client";

import React from "react";
import classNames from "classnames";
import { UniqueForm } from "@/Components/ui/creat-account-form";
import { useSession } from "@/contexts/SessionContext";

function CreateTeamPage() {
	const { user } = useSession();

	if (!user) {
		return (
			<div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-950">
				<div className="p-8 text-center">
					<p className="text-green-300">Please sign in to create a team.</p>
				</div>
			</div>
		);
	}

	return (
		<div
			className={classNames(
				"scrollbar-hide h-full w-full overflow-x-hidden overflow-y-scroll scroll-smooth",
				"grid grid-cols-[1fr] grid-rows-[1fr] items-center justify-items-center"
			)}
		>
			<UniqueForm />
		</div>
	);
}

export default CreateTeamPage;
