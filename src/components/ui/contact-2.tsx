"use client";

import React from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/lib/supabase/client";
import { useToast } from "./toast-1";
import RotatingBorder from "./rotating-border";

interface Contact2Props {
	title?: string;
	description?: string;
	phone?: string;
	email?: string;
	web?: { label: string; url: string };
}

export const Contact2 = ({
	title = "Contact Us",
	description = "We are available for questions, feedback and any kind of support we can provide. Let us know how we can help!",
	// phone = "8509768930",
	email = "support@sristi.tech",
	web = { label: "sristi.tech", url: "https://www.sristi.tech" },
}: Contact2Props) => {
	const [userEmail, setUserEmail] = React.useState<string | undefined>("");
	const [formData, setFormData] = React.useState({
		firstName: "",
		lastName: "",
		email: "",
		phone: "",
		subject: "",
		message: "",
	});
	const [isSubmitting, setIsSubmitting] = React.useState(false);
	const [submitStatus, setSubmitStatus] = React.useState<"idle" | "success" | "error">("idle");

	const showToast = useToast().showToast;

	React.useEffect(() => {
		supabase.auth.getSession().then(({ data: { session } }) => {
			const email = session?.user.email;
			setUserEmail(email);
			if (email) {
				setFormData((prev) => ({ ...prev, email }));
			}
		});
	}, []);

	const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
		const { id, value } = e.target;
		setFormData((prev) => ({ ...prev, [id]: value }));
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setIsSubmitting(true);
		setSubmitStatus("idle");

		try {
			const response = await fetch("/api/contact", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(formData),
			});

			const result = await response.json();

			if (result.success) {
				setSubmitStatus("success");
				showToast("Message sent successfully!", "success");
				// Reset form
				setFormData({
					firstName: "",
					lastName: "",
					email: userEmail || "",
					phone: "",
					subject: "",
					message: "",
				});
			} else {
				setSubmitStatus("error");
				console.error("Form submission failed:", result.error);
				showToast("Failed to send message. Please try again.", "error");
			}
		} catch (error) {
			setSubmitStatus("error");
			console.error("Error submitting form:", error);
			showToast("Failed to send message. Please try again.", "error");
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<section className="px-8 py-32">
			<div className="mx-auto flex w-fit flex-col justify-between gap-10 rounded-2xl bg-green-700/50 p-10 backdrop-blur-lg lg:flex-row lg:gap-20">
				<div className="mx-auto flex max-w-sm flex-col justify-between gap-10 font-[sourcecode]">
					<div className="text-center lg:text-left">
						<h1 className="mb-2 text-5xl font-semibold lg:mb-1 lg:text-6xl">{title}</h1>
						<p className="text-muted-foreground">{description}</p>
					</div>
					<div className="mx-auto w-fit lg:mx-0">
						<h3 className="mb-2 text-center text-2xl font-semibold lg:text-left">
							Contact Details
						</h3>
						<ul className="ml-4 list-disc">
							{/* <li>
								<span className="font-bold">Phone: </span>
								{phone}
							</li> */}
							<li>
								<span className="font-bold">Email: </span>
								<a href={`mailto:${email}`} className="underline">
									{email}
								</a>
							</li>
							<li>
								<span className="font-bold">Web: </span>
								<a href={web.url} target="_blank" className="underline">
									{web.label}
								</a>
							</li>
						</ul>
					</div>
				</div>
				<RotatingBorder colour="bg-green-600">
					<form
						onSubmit={handleSubmit}
						className="mx-auto flex max-w-screen-md flex-col gap-6 rounded-lg border border-black/65 bg-[#111111] p-10 backdrop-blur-2xl"
					>
						{submitStatus === "success" && (
							<div className="rounded-lg border border-green-500/20 bg-green-900/20 p-4 text-green-400">
								Thank you! Your message has been sent successfully.
							</div>
						)}
						{submitStatus === "error" && (
							<div className="rounded-lg border border-red-500/20 bg-red-900/20 p-4 text-red-400">
								Sorry, there was an error sending your message. Please try again.
							</div>
						)}
						<div className="flex gap-4">
							<div className="grid w-full items-center gap-1.5">
								<Label htmlFor="firstName">First Name</Label>
								<Input
									type="text"
									id="firstName"
									placeholder="First Name"
									value={formData.firstName}
									onChange={handleInputChange}
									required
								/>
							</div>
							<div className="grid w-full items-center gap-1.5">
								<Label htmlFor="lastName">Last Name</Label>
								<Input
									type="text"
									id="lastName"
									placeholder="Last Name"
									value={formData.lastName}
									onChange={handleInputChange}
									required
								/>
							</div>
						</div>
						<div className="grid w-full items-center gap-1.5">
							<Label htmlFor="email">Email</Label>
							<Input
								type="email"
								id="email"
								placeholder="Email"
								value={formData.email}
								onChange={handleInputChange}
								readOnly={!!userEmail}
								required
							/>
						</div>
						<div className="grid w-full items-center gap-1.5">
							<Label htmlFor="phone">Phone</Label>
							<Input
								type="tel"
								id="phone"
								placeholder="Phone"
								value={formData.phone}
								onChange={handleInputChange}
								required
							/>
						</div>
						<div className="grid w-full items-center gap-1.5">
							<Label htmlFor="subject">Subject</Label>
							<Input
								type="text"
								id="subject"
								placeholder="Subject"
								value={formData.subject}
								onChange={handleInputChange}
								required
							/>
						</div>
						<div className="grid w-full gap-1.5">
							<Label htmlFor="message">Message</Label>
							<Textarea
								placeholder="Type your message here."
								id="message"
								value={formData.message}
								onChange={handleInputChange}
								required
								minLength={10}
							/>
						</div>
						<Button type="submit" className="w-full" disabled={isSubmitting}>
							{isSubmitting ? "Sending..." : "Send Message"}
						</Button>
					</form>
				</RotatingBorder>
			</div>
		</section>
	);
};
