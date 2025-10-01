"use client";

import { validateTeamId } from "@/lib/teams/validate-id";
import classNames from "classnames";
import { useParams } from "next/navigation";
import React from "react";
import { TeamDetails } from "@/components/teams/team-details";
import { supabase } from "@/lib/supabase/client";
import { db } from "@/constatnts/db-details";

function TeamPage() {
	const { id } = useParams();

	const [isValidTeamId, setIsValidTeamId] = React.useState<boolean | null>(null);
	const [teamInfo, setTeamInfo] = React.useState<{
		id: string;
		name: string;
		created_at: string;
		members_count: number;
		leader_id: string;
	}>({
		id: "",
		name: "",
		created_at: "",
		members_count: 0,
		leader_id: "",
	});
	const [members, setMembers] = React.useState<
		Array<{ id: string; name: string; email: string }>
	>([]);

	React.useEffect(() => {
		const checkTeamId = async () => {
			const isValid = await validateTeamId({ team_id: id as string });
			setIsValidTeamId(isValid);
		};
		checkTeamId();

		const fetchTeamData = async () => {
			const { data, error } = await supabase
				.from(db.tables.TEAMS_TABLE)
				.select("team_id, team_name, created_at, total_members, leader_id")
				.eq("team_id", id)
				.single();

			console.log(data, error);

			if (error) {
				console.error("Error fetching team data:", error);
				return;
			}

			setTeamInfo({
				id: data.team_id,
				name: data.team_name,
				created_at: data.created_at,
				members_count: data.total_members,
				leader_id: data.leader_id,
			});
		};

		fetchTeamData();

		const fetchTeamMembers = async () => {
			// const { data, error } = await supabase
			// 	.from(db.tables.TEAMS_USERS_TABLE)
			// 	.select(" users_id, users( name, email )")
			// 	.eq("team_id", id);
			// if (error) {
			// 	console.error("Error fetching team members:", error);
			// 	return;
			// }
			// const membersList = data.map((item) => ({
			// 	id: item.users_id,
			// 	users_name: item.users.name,
			// 	email: item.users.email,
			// }));
			// setMembers(membersList);
		};
		fetchTeamMembers();
	}, [id]);

	React.useEffect(() => {
		console.log("Team Info Updated:", teamInfo);
	}, [teamInfo]);

	return (
		<div className={classNames("h-full w-full before:inset-0")}>
			{isValidTeamId === false && <div className="text-red-500">Invalid Team ID</div>}
			{isValidTeamId === true && <div className="text-green-500">Valid Team ID: {id}</div>}
			{isValidTeamId === null && <div className="text-gray-500">Validating Team ID...</div>}
			<TeamDetails className="mt-4" teamInfo={teamInfo} members={members} />
		</div>
	);
}

export default TeamPage;
