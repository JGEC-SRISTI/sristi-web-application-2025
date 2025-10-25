"use client";
import classNames from "classnames";
import { useRouter } from "next/navigation";
import React from "react";

const TeamDetails = ({
	className,
	teamInfo,
	members,
}: {
	className?: classNames.Argument;
	teamInfo?: {
		id: string;
		name: string;
		created_at: string;
		members_count: number;
	};
	members?: Array<{ users_id: string; name: string; email: string }>;
}) => {
	const router = useRouter();

	return (
		<div className={classNames("text-white", "", className)}>
			Team : {teamInfo?.name || "Team Name"}
			<br />
			Created At : {teamInfo?.created_at || "Creation Date"}
			<br />
			Members Count : {teamInfo?.members_count || 0}
			<br />
			{/* Add more team details as needed */}
			Members:
			<ul>
				{members && members.length > 0 ? (
					members.map((member) => (
						<li
							key={member.users_id}
							onClick={() => router.push(`/users/${member.users_id}`)}
							className="cursor-pointer hover:underline"
						>
							{member.name} ({member.email})
						</li>
					))
				) : (
					<li>No members found.</li>
				)}
			</ul>
		</div>
	);
};

export { TeamDetails };
