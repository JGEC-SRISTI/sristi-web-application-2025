"use client";
import { Contact2 } from "@/components/ui/contact-2";
import { useSession } from "@/contexts/SessionContext";
import React, { lazy, Suspense } from "react";
import ContactSkeleton from "@/components/contact/ContactSkeleton";

// Lazy load the contact component for better performance
const LazyCodeEditorContact = lazy(() => import("@/components/ui/TerminalFrame"));

function ContactPage() {
	// return <Contact2 />;
	const { loading } = useSession();
	if (loading) return <ContactSkeleton />;
	return (
		<div className="grid min-h-screen grid-cols-1 items-center justify-center md:h-full md:min-h-0">
			<div className="mx-auto mt-20 max-w-7xl text-center font-mono md:mt-24">
				<h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
					Contact Us
				</h1>
				<p className="text-md mx-auto mt-4 w-fit text-gray-300">
					Have questions or need assistance? Reach out to our team at SRISTI.
				</p>
			</div>
			<Suspense
				fallback={
					<div className="mx-auto w-full max-w-4xl px-4">
						<div className="border-border bg-card/30 animate-pulse space-y-6 rounded-lg border p-6 sm:p-8 md:space-y-4">
							<div className="bg-muted/40 h-[500px] w-full rounded md:h-96" />
						</div>
					</div>
				}
			>
				<LazyCodeEditorContact />
			</Suspense>
		</div>
	);
}

export default ContactPage;
