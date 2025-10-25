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
			<h1 className="mb-20 text-2xl font-bold">Contact Us</h1>
			<CodeEditorContact />
		</div>
	);
}

export default ContactPage;
