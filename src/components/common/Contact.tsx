"use client";

import React from "react";
import RotatingBorder from "../ui/rotating-border";

type PersonnelContact = {
	name: string;
	phone: string;
	email: string;
};

interface Contact2Props {
	title?: string;
	description?: string;
	email?: string;
	web?: { label: string; url: string };
	contactPersonnel?: PersonnelContact[];
}

const defaultPersonnel: PersonnelContact[] = [
	{
		name: "SRISTI Support",
		phone: "+91 12345 67890",
		email: "support@sristi.tech",
	},
	{
		name: "Technical Team",
		phone: "+91 98765 43210",
		email: "tech@sristi.tech",
	},
];

export const Contact = ({
	title = "Contact Us",
	description = "We are available for questions, feedback and any kind of support we can provide. Let us know how we can help!",
	email = "support@sristi.tech",
	web = { label: "sristi.tech", url: "https://www.sristi.tech" },
	// 4. Destructured the new prop with its default
	contactPersonnel = defaultPersonnel,
}: Contact2Props) => {
	// 5. Removed all useState, useEffect, and handler functions related to the form

	return (
		<section className="px-8 py-32">
			<div className="mx-auto flex w-fit flex-col justify-between gap-10 rounded-2xl bg-green-700/50 p-10 backdrop-blur-lg lg:flex-row lg:gap-20">
				{/* This is the left column, which is unchanged */}
				<div className="mx-auto flex max-w-sm flex-col justify-between gap-10 font-[sourcecode]">
					<div className="text-center lg:text-left">
						<h1 className="mb-2 text-5xl font-semibold lg:mb-1 lg:text-6xl">{title}</h1>
						<p className="text-muted-foreground">{description}</p>
					</div>
					<div className="mx-auto w-fit lg:mx-0">
						<h3 className="mb-2 text-center text-2xl font-semibold lg:text-left">
							General Contact
						</h3>
						<ul className="ml-4 list-disc">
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
					<div className="mx-auto flex max-w-screen-md flex-col gap-6 rounded-lg border border-black/65 bg-[#111111] p-10 backdrop-blur-2xl">
						<h3 className="mb-2 text-center text-2xl font-semibold lg:text-left">
							Key Contacts
						</h3>
						<div className="flex flex-col gap-6">
							{/* 7. Map over the new contactPersonnel prop */}
							{contactPersonnel.map((person, index) => (
								<div key={index} className="rounded-md border border-white/20 p-4">
									<h4 className="text-xl font-semibold text-green-400">
										{person.name}
									</h4>
									<ul className="mt-2 ml-4 list-disc space-y-1">
										<li>
											<span className="font-bold">Phone: </span>
											<a href={`tel:${person.phone}`} className="underline">
												{person.phone}
											</a>
										</li>
										<li>
											<span className="font-bold">Email: </span>
											<a
												href={`mailto:${person.email}`}
												className="underline"
											>
												{person.email}
											</a>
										</li>
									</ul>
								</div>
							))}
						</div>
					</div>
				</RotatingBorder>
			</div>
		</section>
	);
};
