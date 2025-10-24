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
	return <CodeEditorContact />;
}

export default ContactPage;
