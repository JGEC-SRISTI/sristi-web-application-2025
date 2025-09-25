"use client";

import { cn } from "@/lib/utils";
import { useParams } from "next/navigation";
import React from "react";

// public profile view page
function UserProfilePage() {
	const { id } = useParams();

	return (
		<div className={cn("grid h-full w-full grid-rows-1 place-items-center text-amber-200")}>
			<div className="text-white">
				User ID : <code className={cn("text-green-400")}>{id}</code>
			</div>
		</div>
	);
}

// public profile view page
export default UserProfilePage;
