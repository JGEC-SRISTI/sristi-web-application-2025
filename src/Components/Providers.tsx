"use client";

import { SessionProvider } from "@/contexts/SessionContext";
import { UserProvider } from "@/contexts/UserContext";

export function Providers({ children }: { children: React.ReactNode }) {
	return (
		<SessionProvider>
			<UserProvider>{children}</UserProvider>
		</SessionProvider>
	);
}
