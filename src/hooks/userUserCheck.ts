import { useSession } from "@/contexts/SessionContext";
import { checkForAlreadyRegisteredUser } from "@/services/userService";
import { redirect } from "next/navigation";
import { useEffect, useState } from "react";

export function userUserCheck() {
	const { user, loading } = useSession();
	const [checking, setChecking] = useState(true);
	useEffect(() => {
		if (!loading && user) {
			checkForAlreadyRegisteredUser(user?.id || "").then((isRegistered) => {
				if (isRegistered) {
					redirect("/payments");
				} else {
					setChecking(false);
				}
			});
		} else if (!loading && !user) {
			setChecking(false);
		}
	}, [user, loading]);

	return { user, loading, checking };
}
