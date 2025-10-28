import { useEffect, useState } from "react";
import { useSafeUser } from "@/contexts/UserContext";

export const useRegistrationCheck = () => {
	const { user, loading } = useSafeUser();
	const [isRegistered, setIsRegistered] = useState<boolean>(false);
	const [checking, setChecking] = useState(true);

	useEffect(() => {
		setChecking(loading);
		if (user) {
			setIsRegistered(true);
		} else {
			setIsRegistered(false);
		}
	}, [user, loading]);

	return { isRegistered, checking };
};
