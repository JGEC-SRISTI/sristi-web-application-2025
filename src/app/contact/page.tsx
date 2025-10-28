"use client";
import { Contact2 } from "@/components/ui/contact-2";
import CodeEditorContact from "@/components/ui/TerminalFrame";
import { useSession } from "@/contexts/SessionContext";
import React from "react";
import Loading from "../loading";

function ContactPage() {
	// return <Contact2 />;
	const { loading } = useSession();
	if (loading) return <Loading />;
	return (
		<div className="grid grid-cols-1 items-center justify-center md:mt-10">
			<div className="mx-auto mt-20 max-w-7xl text-center font-mono">
				<h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
					Contact Us
				</h1>
				<p className="text-md mx-auto mt-4 w-fit text-gray-300 backdrop-blur-2xl">
					Have questions or need assistance? Reach out to our team at SRISTI.
				</p>
			</div>
			<div className="mt-15">
				<CodeEditorContact />
			</div>
		</div>
	);
}

export default ContactPage;
