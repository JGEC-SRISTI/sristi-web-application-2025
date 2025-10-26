"use client";

import React, { useState, useEffect } from "react";
import { File, Folder, Tree } from "@/components/ui/file-tree";
import { Check, ChevronRight, Copy, Menu, Rabbit, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import RabbitSVG from "../Rabbit";

interface ContactData {
	name: string;
	phone: string;
	email: string;
	role: string;
}

interface FileNode {
	id: string;
	name: string;
	data?: ContactData;
}

interface EventNode {
	id: string;
	name: string;
	heads: FileNode[];
}

// Categories array

// Each event category — placeholder data for now
const miscellaneous: EventNode[] = [
	{
		id: "misc1",
		name: "Misc Event",
		heads: [
			{
				id: "misc_head",
				name: "John Doe",
				data: {
					name: "John Doe",
					phone: "+91 99999 99999",
					email: "john.doe@event.com",
					role: "Event Head",
				},
			},
		],
	},
];

const technical: EventNode[] = [
	{
		id: "coding",
		name: "Coding Event",
		heads: [
			{
				id: "bitan",
				name: "Bitan Das",
				data: {
					name: "Bitan Das",
					phone: "+91 98765 43210",
					email: "bitan.das@event.com",
					role: "Event Head",
				},
			},
		],
	},
	{
		id: "codehunt",
		name: "Code Hunt",
		heads: [
			{
				id: "prajwal",
				name: "Prajwal Lakra",
				data: {
					name: "Prajwal Lakra",
					phone: "+91 91234 56789",
					email: "prajwal.lakra@event.com",
					role: "Event Head",
				},
			},
		],
	},
	{
		id: "bugbounty",
		name: "Bug Bounty",
		heads: [
			{
				id: "rajdeep",
				name: "Rajdeep Pal",
				data: {
					name: "Rajdeep Pal",
					phone: "+91 91234 56789",
					email: "rajdeep.pal@event.com",
					role: "Event Head",
				},
			},
		],
	},
];

const civilized: EventNode[] = [
	{
		id: "civil1",
		name: "Civil Project Expo",
		heads: [
			{
				id: "civil_head",
				name: "Jane Doe",
				data: {
					name: "Jane Doe",
					phone: "+91 91234 56789",
					email: "jane.doe@event.com",
					role: "Event Head",
				},
			},
		],
	},
];

const managerial: EventNode[] = [
	{
		id: "mng1",
		name: "Business Challenge",
		heads: [
			{
				id: "mng_head",
				name: "Ravi Sharma",
				data: {
					name: "Ravi Sharma",
					phone: "+91 91234 56788",
					email: "ravi.sharma@event.com",
					role: "Event Head",
				},
			},
		],
	},
];

const automation: EventNode[] = [
	{
		id: "auto1",
		name: "Automation Hackathon",
		heads: [
			{
				id: "auto_head",
				name: "Priya Nair",
				data: {
					name: "Priya Nair",
					phone: "+91 91234 56777",
					email: "priya.nair@event.com",
					role: "Event Head",
				},
			},
		],
	},
];

const aeronautical: EventNode[] = [
	{
		id: "aero1",
		name: "Aero Model Challenge",
		heads: [
			{
				id: "aero_head",
				name: "Arjun Rao",
				data: {
					name: "Arjun Rao",
					phone: "+91 91234 56776",
					email: "arjun.rao@event.com",
					role: "Event Head",
				},
			},
		],
	},
];

const gamiacs: EventNode[] = [
	{
		id: "game1",
		name: "E-Sports Arena",
		heads: [
			{
				id: "game_head",
				name: "Kiran Patel",
				data: {
					name: "Kiran Patel",
					phone: "+91 91234 56775",
					email: "kiran.patel@event.com",
					role: "Event Head",
				},
			},
		],
	},
];

const onsite: EventNode[] = [
	{
		id: "onsite1",
		name: "Onsite Showdown",
		heads: [
			{
				id: "onsite_head",
				name: "Sneha Das",
				data: {
					name: "Sneha Das",
					phone: "+91 91234 56774",
					email: "sneha.das@event.com",
					role: "Event Head",
				},
			},
		],
	},
];

const coordinators: FileNode[] = [
	{
		id: "ankit",
		name: "Ankit Ghosh",
		data: {
			name: "Ankit Ghosh",
			phone: "+91 98765 43211",
			email: "ankit.ghosh@event.com",
			role: "Coordinator",
		},
	},
	{
		id: "sourashihs",
		name: "Sourashis Ghosh",
		data: {
			name: "Sourashis Ghatak",
			phone: "+91 98765 43212",
			email: "sourashis.ghatak@event.com",
			role: "Coordinator",
		},
	},
];

const CodeEditorContact = () => {
	const [selectedFile, setSelectedFile] = useState<FileNode | null>(null);
	const [sidebarOpen, setSidebarOpen] = useState(false);
	const [matrixText, setMatrixText] = useState("");
	const [copiedField, setCopiedField] = useState<string | null>(null);

	const handleCopy = (text: string, field: string) => {
		navigator.clipboard.writeText(text);
		setCopiedField(field);
		setTimeout(() => setCopiedField(null), 2000);
	};

	useEffect(() => {
		// Matrix-style random character generation effect
		const chars = "01アイウエオカキクケコサシスセソタチツテト";
		let text = "";
		for (let i = 0; i < 50; i++) {
			text += chars[Math.floor(Math.random() * chars.length)];
		}
		setMatrixText(text);
	}, []);

	const handleFileSelect = (file: FileNode) => {
		if (file.data) {
			setSelectedFile(file);
			if (window.innerWidth < 768) {
				setSidebarOpen(false);
			}
		}
	};

	return (
		<div className="relative mx-auto mt-5 mb-15 flex h-[400px] w-[90%] max-w-full overflow-hidden rounded-lg border border-green-500 bg-black px-4 shadow-lg shadow-green-500/20 sm:px-6 md:mt-20 md:mb-20 md:h-[550px] md:max-w-5xl">
			{sidebarOpen && (
				<div
					className="fixed inset-0 z-20 bg-black/70 md:hidden"
					onClick={() => setSidebarOpen(false)}
				/>
			)}

			<div
				className={`border-r border-green-500 bg-black transition-all duration-300 ${
					sidebarOpen ? "z-30 w-60 sm:w-56 md:w-64" : "w-0 md:z-10"
				} absolute h-full flex-shrink-0 overflow-hidden md:relative md:z-10`}
			>
				<div className="flex items-center justify-between border-b border-green-500 px-3 py-3 md:px-4">
					<span className="glow-text text-xs font-semibold text-green-400 md:text-sm">
						SYSTEM_EXPLORER
					</span>
					<Button
						variant="ghost"
						size="icon"
						className="h-6 w-6 hover:bg-green-500/20 hover:text-green-400 md:hidden"
						onClick={() => setSidebarOpen(false)}
					>
						<X className="h-4 w-4" />
					</Button>
				</div>
				<div className="h-[calc(100%-3rem)] overflow-auto p-2">
					<Tree
						className="matrix-tree w-full text-xs md:text-sm"
						initialSelectedId="system_contacts"
						initialExpandedItems={["system_contacts", "event_heads"]}
					>
						<Folder element="system_contacts" value="system_contacts">
							<Folder element="coordinators" value="coordinators">
								{coordinators.map((coordinator) => (
									<File
										key={coordinator.id}
										value={coordinator.id}
										fileIcon={
											<span className="glow-text text-green-400">▸</span>
										}
										onClick={() => handleFileSelect(coordinator)}
									>
										<p className="font-mono text-green-300">
											{coordinator.id}.sys
										</p>
									</File>
								))}
							</Folder>
						</Folder>
						<Folder element="event_heads" value="event_heads">
							<Folder element="TECHNICAL" value="TECHNICAL">
								{technical.map((head) => (
									<Folder key={head.id} element={head.name} value={head.id}>
										<File
											key={head.heads[0].id}
											value={head.heads[0].id}
											fileIcon={
												<span className="glow-text text-green-400">▸</span>
											}
											onClick={() => handleFileSelect(head.heads[0])}
										>
											<p className="font-mono text-green-300">
												{head.heads[0].id}.sys
											</p>
										</File>
									</Folder>
								))}
							</Folder>
							<Folder element="CIVILIZED" value="CIVILIZED">
								{civilized.map((head) => (
									<Folder key={head.id} element={head.name} value={head.id}>
										<File
											key={head.heads[0].id}
											value={head.heads[0].id}
											fileIcon={
												<span className="glow-text text-green-400">▸</span>
											}
											onClick={() => handleFileSelect(head.heads[0])}
										>
											<p className="font-mono text-green-300">
												{head.heads[0].id}.sys
											</p>
										</File>
									</Folder>
								))}
							</Folder>

							<Folder element="MANAGERIAL" value="MANAGERIAL">
								{managerial.map((head) => (
									<Folder key={head.id} element={head.name} value={head.id}>
										<File
											key={head.heads[0].id}
											value={head.heads[0].id}
											fileIcon={
												<span className="glow-text text-green-400">▸</span>
											}
											onClick={() => handleFileSelect(head.heads[0])}
										>
											<p className="font-mono text-green-300">
												{head.heads[0].id}.sys
											</p>
										</File>
									</Folder>
								))}
							</Folder>

							<Folder element="AUTOMATION" value="AUTOMATION">
								{automation.map((head) => (
									<Folder key={head.id} element={head.name} value={head.id}>
										<File
											key={head.heads[0].id}
											value={head.heads[0].id}
											fileIcon={
												<span className="glow-text text-green-400">▸</span>
											}
											onClick={() => handleFileSelect(head.heads[0])}
										>
											<p className="font-mono text-green-300">
												{head.heads[0].id}.sys
											</p>
										</File>
									</Folder>
								))}
							</Folder>

							<Folder element="AERONAUTICAL" value="AERONAUTICAL">
								{aeronautical.map((head) => (
									<Folder key={head.id} element={head.name} value={head.id}>
										<File
											key={head.heads[0].id}
											value={head.heads[0].id}
											fileIcon={
												<span className="glow-text text-green-400">▸</span>
											}
											onClick={() => handleFileSelect(head.heads[0])}
										>
											<p className="font-mono text-green-300">
												{head.heads[0].id}.sys
											</p>
										</File>
									</Folder>
								))}
							</Folder>

							<Folder element="GAMIACS" value="GAMIACS">
								{gamiacs.map((head) => (
									<Folder key={head.id} element={head.name} value={head.id}>
										<File
											key={head.heads[0].id}
											value={head.heads[0].id}
											fileIcon={
												<span className="glow-text text-green-400">▸</span>
											}
											onClick={() => handleFileSelect(head.heads[0])}
										>
											<p className="font-mono text-green-300">
												{head.heads[0].id}.sys
											</p>
										</File>
									</Folder>
								))}
							</Folder>

							<Folder element="ONSITE" value="ONSITE">
								{onsite.map((head) => (
									<Folder key={head.id} element={head.name} value={head.id}>
										<File
											key={head.heads[0].id}
											value={head.heads[0].id}
											fileIcon={
												<span className="glow-text text-green-400">▸</span>
											}
											onClick={() => handleFileSelect(head.heads[0])}
										>
											<p className="font-mono text-green-300">
												{head.heads[0].id}.sys
											</p>
										</File>
									</Folder>
								))}
							</Folder>

							<Folder element="MISCELLANEOUS" value="MISCELLANEOUS">
								{miscellaneous.map((head) => (
									<Folder key={head.id} element={head.name} value={head.id}>
										<File
											key={head.heads[0].id}
											value={head.heads[0].id}
											fileIcon={
												<span className="glow-text text-green-400">▸</span>
											}
											onClick={() => handleFileSelect(head.heads[0])}
										>
											<p className="font-mono text-green-300">
												{head.heads[0].id}.sys
											</p>
										</File>
									</Folder>
								))}
							</Folder>
						</Folder>

						<Folder element="follow_us" value="follow_us">
							<File
								value="social_media"
								fileIcon={<span className="glow-text text-green-400">▸</span>}
								onClick={() => {
									window.open("https://sristi.tech", "_blank");
								}}
							>
								<p className="font-mono text-green-300">instagram.sys</p>
							</File>
							<File
								value="social_media"
								fileIcon={<span className="glow-text text-green-400">▸</span>}
								onClick={() => {
									window.open("https://sristi.tech", "_blank");
								}}
							>
								<p className="font-mono text-green-300">discord.sys</p>
							</File>
							<File
								value="social_media"
								fileIcon={<span className="glow-text text-green-400">▸</span>}
								onClick={() => {
									window.open("https://sristi.tech", "_blank");
								}}
							>
								<p className="font-mono text-green-300">facebook.sys</p>
							</File>
						</Folder>
					</Tree>
				</div>
			</div>

			{/* Main Editor Area */}
			<div className="relative z-10 flex min-w-0 flex-1 flex-col">
				{/* Top Bar */}
				<div className="flex flex-shrink-0 items-center gap-2 border-b border-green-500 bg-black px-2 py-2 md:gap-3 md:px-4">
					<Button
						variant="ghost"
						size="icon"
						className="h-8 w-8 cursor-pointer hover:bg-green-500/20 hover:text-green-400 md:h-10 md:w-10"
						onClick={() => setSidebarOpen(!sidebarOpen)}
					>
						{sidebarOpen ? (
							<ChevronRight className="h-4 w-4 md:h-5 md:w-5" />
						) : (
							<RabbitSVG className="h-8 w-8 md:h-10 md:w-10" />
						)}
					</Button>
					{selectedFile && (
						<div className="flex items-center gap-1 rounded border border-green-500/30 bg-green-500/10 px-2 py-1 md:gap-2 md:px-3">
							<span className="glow-text text-sm text-green-400 md:text-base">▸</span>
							<span className="max-w-[120px] truncate font-mono text-xs text-green-300 sm:max-w-none md:text-sm">
								{selectedFile.name}.sys
							</span>
							<Button
								variant="ghost"
								size="icon"
								className="h-5 w-5 min-w-5 hover:bg-green-500/20 hover:text-green-400"
								onClick={() => setSelectedFile(null)}
							>
								<X className="h-4 w-4 text-red-500" />
							</Button>
						</div>
					)}
				</div>

				{/* Editor Content */}
				<div className="relative flex-1 overflow-auto bg-black">
					{selectedFile && selectedFile.data ? (
						<div className="relative z-0 p-3 font-mono text-xs md:p-6 md:text-sm">
							<div className="mb-3 text-green-500 opacity-70 md:mb-4">
								&gt; SYSTEM_CONTACT_PROTOCOL
							</div>
							<div className="space-y-2 md:space-y-3">
								<div className="flex flex-wrap">
									<span className="text-green-400">const</span>
									<span className="ml-2 text-green-300">agent_name</span>
									<span className="ml-2 text-green-500">=</span>
									<span className="ml-2 break-all text-green-200">
										&quot;{selectedFile.data.name}&quot;
									</span>
									<span className="text-green-500">;</span>
								</div>
								<div className="flex flex-wrap">
									<span className="text-green-400">const</span>
									<span className="ml-2 text-green-300">clearance_level</span>
									<span className="ml-2 text-green-500">=</span>
									<span className="ml-2 break-all text-green-200">
										&quot;{selectedFile.data.role}&quot;
									</span>
									<span className="text-green-500">;</span>
								</div>
								<div className="flex flex-wrap">
									<span className="text-green-400">const</span>
									<span className="ml-2 text-green-300">comm_channel</span>
									<span className="ml-2 text-green-500">=</span>
									<span className="ml-2 break-all text-green-200">
										&quot;{selectedFile.data.phone}&quot;
									</span>
									<span className="text-green-500">;</span>
								</div>
								<div className="flex flex-wrap">
									<span className="text-green-400">const</span>
									<span className="ml-2 text-green-300">data_stream</span>
									<span className="ml-2 text-green-500">=</span>
									<span className="ml-2 break-all text-green-200">
										&quot;{selectedFile.data.email}&quot;
									</span>
									<span className="text-green-500">;</span>
								</div>

								<div className="mt-6 border-t border-green-500/30 pt-4 md:mt-8 md:pt-6">
									<div className="mb-3 text-green-500 opacity-70 md:mb-4">
										&gt; AGENT_PROFILE_CARD
									</div>
									<div className="glow-border w-full rounded-lg border border-green-500 bg-black p-4 md:max-w-md md:p-6">
										<h3 className="glow-text mb-1 text-lg font-bold text-green-300 md:text-xl">
											{selectedFile.data.name}
										</h3>
										<p className="mb-3 text-xs text-green-500 md:mb-4 md:text-sm">
											{selectedFile.data.role}
										</p>
										<div className="space-y-2">
											<div className="flex items-center gap-2">
												<span className="text-green-500">Phone</span>
												<span className="font-mono text-xs break-all text-green-300 md:text-sm">
													{selectedFile.data.phone}
												</span>
												<Button
													variant="ghost"
													size="icon"
													className="h-5 w-5 min-w-5 hover:bg-green-500/20 hover:text-green-400"
													onClick={() =>
														handleCopy(
															selectedFile.data?.phone || "",
															"phone"
														)
													}
												>
													{copiedField === "phone" ? (
														<Check className="h-3 w-3 text-green-400" />
													) : (
														<Copy className="h-3 w-3" />
													)}
												</Button>
											</div>
											<div className="flex items-center gap-2">
												<span className="text-green-500">Email</span>
												<span className="font-mono text-xs break-all text-green-300 md:text-sm">
													{selectedFile.data.email}
												</span>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					) : (
						<div className="relative z-0 flex h-full items-center justify-center text-green-500">
							<div className="px-4 text-center">
								<p className="mb-4 text-sm text-green-400 md:text-base">
									Follow the white-rabbit{" "}
									<RabbitSVG className="top-1 bottom-2.5 mx-1 inline-block size-10 bg-black" />{" "}
									to decrypt the AGENTS_CONTACT.
								</p>

								<div className="mt-4 text-xs text-green-500/50">SYSTEM_READY</div>
							</div>

							<div className="absolute bottom-0 w-full text-center text-xs text-green-500/70">
								In Case of issues, reach out to{" "}
								<span className="font-mono text-green-300">sristi@jgec.ac.in</span>
							</div>
						</div>
					)}
				</div>
			</div>

			{/* Custom CSS for Matrix effects */}
			<style jsx>{`
				.glow-text {
					text-shadow:
						0 0 5px #00ff00,
						0 0 10px #00ff00;
				}

				.glow-border {
					box-shadow:
						0 0 10px rgba(0, 255, 0, 0.3),
						inset 0 0 10px rgba(0, 255, 0, 0.1);
				}

				.matrix-rain {
					position: absolute;
					top: -100%;
					left: 0;
					width: 100%;
					height: 200%;
					background: linear-gradient(
						to bottom,
						transparent 0%,
						rgba(0, 255, 0, 0.1) 50%,
						transparent 100%
					);
					animation: matrixRain 3s linear infinite;
				}

				@keyframes matrixRain {
					0% {
						transform: translateY(-100%);
					}
					100% {
						transform: translateY(100%);
					}
				}

				.matrix-tree :global(.file) {
					color: #00ff00;
					font-family: monospace;
				}

				.matrix-tree :global(.folder) {
					color: #00ff00;
					font-family: monospace;
				}

				/* Reduce glow intensity on mobile */
				@media (max-width: 768px) {
					.glow-text {
						text-shadow:
							0 0 3px #00ff00,
							0 0 6px #00ff00;
					}

					.glow-border {
						box-shadow:
							0 0 5px rgba(0, 255, 0, 0.2),
							inset 0 0 5px rgba(0, 255, 0, 0.05);
					}
				}
			`}</style>
		</div>
	);
};

export default CodeEditorContact;
