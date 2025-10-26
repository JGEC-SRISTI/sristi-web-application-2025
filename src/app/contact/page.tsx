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
		<div>
			<h1 className="mt-20 flex justify-center text-2xl font-bold text-green-400 backdrop-blur-2xl">
				contact_us.sys
			</h1>
			<CodeEditorContact />
		</div>
	);
}

export default ContactPage;
