"use client";
import React, { useEffect, useState } from "react";
import Loading from "../loading";
import { useSession } from "@/contexts/SessionContext";
import { useSafeUser } from "@/contexts/UserContext";
import { useRouter } from "next/navigation";
import MyTeam from "@/components/teams/MyTeam";

const MyTeamsPage = () => {
	const [loadingState, setLoadingState] = useState(false);
	const { user: AuthUser, loading } = useSession();
	const { user: safeUser } = useSafeUser();
	const [userId, setUserId] = useState<string | null>(null);
	const router = useRouter();

	useEffect(() => {
		if (!AuthUser || !safeUser) return;

		if (!safeUser.paid) {
			router.push("/users/me");
			return;
		}

		setUserId(AuthUser.id);
		setLoadingState(false);
	}, [AuthUser, safeUser]);

	if (loadingState || loading || !userId) return <Loading />;

	return <MyTeam userId={userId} />;
};

export default MyTeamsPage;
