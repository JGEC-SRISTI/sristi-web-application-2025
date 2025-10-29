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

const technical: EventNode[] = [
	{
		id: "code_chronicles",
		name: "Code Chronicles",
		heads: [
			{
				id: "bitan",
				name: "Bitan Das",
				data: {
					name: "Bitan Das",
					phone: "+91 9434852935",
					email: "bd2709@cse.jgec.ac.in",
					role: "Event Lead",
				},
			},
		],
	},
	{
		id: "j_ctf",
		name: "J-CTF",
		heads: [
			{
				id: "amrik",
				name: "Amrik Hore",
				data: {
					name: "Amrik Hore",
					phone: "+91 8670647294",
					email: "ah2724@ece.jgec.ac.in",
					role: "Event Lead",
				},
			},
		],
	},
	{
		id: "css_battle",
		name: "CSS Battle",
		heads: [
			{
				id: "sumit",
				name: "Sumit Prasad Gupta",
				data: {
					name: "Sumit Prasad Gupta",
					phone: "+91 8617447257",
					email: "sp2717@it.jgec.ac.in",
					role: "Event Lead",
				},
			},
		],
	},
	{
		id: "bug_bounty",
		name: "Bug bounty",
		heads: [
			{
				id: "rajdip",
				name: "Rajdip Pal",
				data: {
					name: "Rajdip Pal",
					phone: "+91 8509768930",
					email: "rp2759@cse.jgec.ac.in",
					role: "Event Lead",
				},
			},
		],
	},
	{
		id: "j_icpc",
		name: "J ICPC",
		heads: [
			{
				id: "pritam",
				name: "Pritam Mohanta",
				data: {
					name: "Pritam Mohanta",
					phone: "+91 7478449766",
					email: "pm2721@it.jgec.ac.in",
					role: "Event Lead",
				},
			},
		],
	},
	{
		id: "paradigm_shift",
		name: "Paradigm Shift",
		heads: [
			{
				id: "nirman",
				name: "Nirman Dey",
				data: {
					name: "Nirman Dey",
					phone: "+91 9679188422",
					email: "nd2719@ece.jgec.ac.in",
					role: "Event Lead",
				},
			},
		],
	},
];

const aeronautical: EventNode[] = [
	{
		id: "aerotwist",
		name: "AeroTwist",
		heads: [
			{
				id: "rupam",
				name: "Rupam  Sharma",
				data: {
					name: "Rupam  Sharma",
					phone: "+91 7478367694",
					email: "rs2761@me.jgec.ac.in",
					role: "Event Lead",
				},
			},
		],
	},
	{
		id: "sputnik",
		name: "Sputnik",
		heads: [
			{
				id: "subham",
				name: "Subham Dasgupta",
				data: {
					name: "Subham Dasgupta",
					phone: "+91 9836691271",
					email: "sd2713@me.jgec.ac.in",
					role: "Event Lead",
				},
			},
		],
	},
];

const managerial: EventNode[] = [
	{
		id: "shark_tank_jolu",
		name: "Shark Tank Jolu",
		heads: [
			{
				id: "md.",
				name: "Md. Moudud Khan",
				data: {
					name: "Md. Moudud Khan",
					phone: "+91 7439332808",
					email: "mm2760@ece.jgec.ac.in",
					role: "Event Lead",
				},
			},
		],
	},
	{
		id: "trade_rush",
		name: "Trade Rush",
		heads: [
			{
				id: "narayan",
				name: "Narayan Paul",
				data: {
					name: "Narayan Paul",
					phone: "+91 9851318831",
					email: "np2762@ee.jgec.ac.in",
					role: "Event Lead",
				},
			},
		],
	},
	{
		id: "stratedgex",
		name: "Stratedgex",
		heads: [
			{
				id: "ayantika",
				name: "Ayantika Ghosh",
				data: {
					name: "Ayantika Ghosh",
					phone: "+91 9883632717",
					email: "ag2760@ce.jgec.ac.in",
					role: "Event Lead",
				},
			},
		],
	},
];

const miscellaneous: EventNode[] = [
	{
		id: "mathemania",
		name: "Mathemania",
		heads: [
			{
				id: "sarbik",
				name: "Sarbik Chatterjee",
				data: {
					name: "Sarbik Chatterjee",
					phone: "+91 7439468772",
					email: "sc2712@cse.jgec.ac.in",
					role: "Event Lead",
				},
			},
		],
	},
	{
		id: "techxibition",
		name: "Techxibition",
		heads: [
			{
				id: "suvayu",
				name: "Suvayu Nandy",
				data: {
					name: "Suvayu Nandy",
					phone: "+91 9382702232",
					email: "sn2729@cse.jgec.ac.in",
					role: "Event Lead",
				},
			},
		],
	},

	{
		id: "seance",
		name: "Seance",
		heads: [
			{
				id: "sudatta",
				name: "Sudatta Pradhan",
				data: {
					name: "Sudatta Pradhan",
					phone: "+91 8967523085",
					email: "sp2728@ece.jgec.ac.in",
					role: "Event Lead",
				},
			},
		],
	},
	{
		id: "verbatium",
		name: "Verbatium",
		heads: [
			{
				id: "ankit",
				name: "Ankit Saha",
				data: {
					name: "Ankit Saha",
					phone: "+91 9062090523",
					email: "as2703@ee.jgec.ac.in",
					role: "Event Lead",
				},
			},
		],
	},
	{
		id: "circuitrix",
		name: "Circuitrix",
		heads: [
			{
				id: "sounak",
				name: "Sounak Chaudhury",
				data: {
					name: "Sounak Chaudhury",
					phone: "+91 9831816534",
					email: "sc2701@ee.jgec.ac.in",
					role: "Event Lead",
				},
			},
		],
	},
];

const onsite: EventNode[] = [
	{
		id: "capture_it",
		name: "Capture It",
		heads: [
			{
				id: "soham",
				name: "Soham Sarkar",
				data: {
					name: "Soham Sarkar",
					phone: "+91 9735787049",
					email: "ss2737@cse.jgec.ac.in",
					role: "Event Lead",
				},
			},
		],
	},
	{
		id: "code_hunt",
		name: "Code Hunt",
		heads: [
			{
				id: "prajwal",
				name: "Prajwal lakra",
				data: {
					name: "Prajwal lakra",
					phone: "+91 6290135829",
					email: "pl2748@cse.jgec.ac.in",
					role: "Event Lead",
				},
			},
		],
	},
];

const civilized: EventNode[] = [
	{
		id: "bridge_the_gap",
		name: "Bridge The Gap",
		heads: [
			{
				id: "pratik",
				name: "Pratik Mondal",
				data: {
					name: "Pratik Mondal",
					phone: "+91 8637097283",
					email: "pm2720@ce.jgec.ac.in",
					role: "Event Lead",
				},
			},
		],
	},
	{
		id: "instridge",
		name: "Instridge",
		heads: [
			{
				id: "khandakar",
				name: "Khandakar Parvez Ahamed",
				data: {
					name: "Khandakar Parvez Ahamed",
					phone: "+91 9002624261",
					email: "kp2727@ce.jgec.ac.in",
					role: "Event Lead",
				},
			},
		],
	},
	{
		id: "rotolare",
		name: "Rotolare",
		heads: [
			{
				id: "sayam",
				name: "Sayam Majumder",
				data: {
					name: "Sayam Majumder",
					phone: "+91 8972900972",
					email: "sm2758@ce.jgec.ac.in",
					role: "Event Lead",
				},
			},
		],
	},
	{
		id: "rise_n_build",
		name: "Rise ‘n’ Build",
		heads: [
			{
				id: "krishanu",
				name: "Krishanu Biswas",
				data: {
					name: "Krishanu Biswas",
					phone: "+91 7865964920",
					email: "kb2739@ce.jgec.ac.in",
					role: "Event Lead",
				},
			},
		],
	},
	{
		id: "level_zero",
		name: "Level Zero",
		heads: [
			{
				id: "rahul",
				name: "Rahul Ghosh",
				data: {
					name: "Rahul Ghosh",
					phone: "+91 9907728956",
					email: "rg2763@ce.jgec.ac.in",
					role: "Event Lead",
				},
			},
		],
	},
];

const gamiacs: EventNode[] = [
	{
		id: "pes",
		name: "PES",
		heads: [
			{
				id: "shuvadeep",
				name: "Shuvadeep Biswas",
				data: {
					name: "Shuvadeep Biswas",
					phone: "+91 8317886730",
					email: "sb2764@it.jgec.ac.in",
					role: "Event Lead",
				},
			},
		],
	},
	{
		id: "bgmi",
		name: "BGMI",
		heads: [
			{
				id: "subham",
				name: "Subham Raul",
				data: {
					name: "Subham Raul",
					phone: "+91 7439675245",
					email: "sr2760@cse.jgec.ac.in",
					role: "Event Lead",
				},
			},
		],
	},
	{
		id: "free_fire",
		name: "Free Fire",
		heads: [
			{
				id: "faizan",
				name: "Faizan Khan",
				data: {
					name: "Faizan Khan",
					phone: "+91 7209950069",
					email: "fk2726@me.jgec.ac.in",
					role: "Event Lead",
				},
			},
		],
	},
	{
		id: "valorant",
		name: "Valorant",
		heads: [
			{
				id: "shirshak",
				name: "Shirshak Pal",
				data: {
					name: "Shirshak Pal",
					phone: "+91 9123835048",
					email: "sp2759@it.jgec.ac.in",
					role: "Event Lead",
				},
			},
		],
	},
	{
		id: "chess",
		name: "Chess",
		heads: [
			{
				id: "agniva",
				name: "Agniva Shee",
				data: {
					name: "Agniva Shee",
					phone: "+91 8961464262",
					email: "as2705@ee.jgec.ac.in",
					role: "Event Lead",
				},
			},
		],
	},
];

const automation: EventNode[] = [
	{
		id: "robo_soccer",
		name: "Robo Soccer",
		heads: [
			{
				id: "rahul",
				name: "Rahul Das",
				data: {
					name: "Rahul Das",
					phone: "+91 7044400678",
					email: "rd2745@ee.jgec.ac.in",
					role: "Event Lead",
				},
			},
		],
	},
	{
		id: "robowar",
		name: "Robowar",
		heads: [
			{
				id: "md",
				name: "Md Toufique",
				data: {
					name: "Md Toufique",
					phone: "+91 9093408662",
					email: "mt2755@ece.jgec.ac.in",
					role: "Event Lead",
				},
			},
		],
	},
	{
		id: "mazemarize",
		name: "Mazemarize",
		heads: [
			{
				id: "biswadip",
				name: "Biswadip Adak",
				data: {
					name: "Biswadip Adak",
					phone: "+91 9775416981",
					email: "ba2721@ece.jgec.ac.in",
					role: "Event Lead",
				},
			},
		],
	},

	{
		id: "takeshis_castle",
		name: "Takeshi's Castle",
		heads: [
			{
				id: "debasis",
				name: "Debasis Mazumder",
				data: {
					name: "Debasis Mazumder",
					phone: "+91 9679639384",
					email: "dm2743@ee.jgec.ac.in",
					role: "Event Lead",
				},
			},
		],
	},
];
const coordinators: FileNode[] = [
	{
		id: "ankit",
		name: "",
		data: {
			name: "Ankit Ghosh",
			phone: "+91 81004 66692",
			email: "ag2726@cse.jgec.ac.in",
			role: "Coordinator",
		},
	},
	{
		id: "sourasish",
		name: "",
		data: {
			name: "Sourasish Ghatak",
			phone: "+91 84201 02512",
			email: "sourashis.ghatak@event.com",
			role: "Coordinator",
		},
	},
];

const eventDirector: FileNode[] = [
	{
		id: "sanglap",
		name: "",
		data: {
			name: "Sanglap  Halder",
			phone: "+91 93398 42205",
			email: "sh2720@ece.jgec.ac.in",
			role: "Event Director",
		},
	},
	{
		id: "avik",
		name: "",
		data: {
			name: "Avik  Halder",
			phone: "+91 86706 64710",
			email: "ah2761@ce.jgec.ac.in",
			role: "Event Director",
		},
	},
	{
		id: "aman",
		name: "",
		data: {
			name: "Aman  Mishra",
			phone: "+91 98046 52071",
			email: "am2706@it.jgec.ac.in",
			role: "Event Director",
		},
	},
];

const CodeEditorContact = () => {
	const [selectedFile, setSelectedFile] = useState<FileNode | null>(null);
	const [selectedEvent, setSelectedEvent] = useState<string | null>(null);
	const [sidebarOpen, setSidebarOpen] = useState(true);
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

	const handleFileSelect = (file: FileNode, event: string) => {
		if (file.data) {
			setSelectedFile(file);
			setSelectedEvent(event);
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
						<X className="h-4 w-4 text-red-500" />
					</Button>
				</div>
				<div className="h-[calc(100%-3rem)] overflow-auto p-2">
					<Tree
						className="matrix-tree w-full text-xs md:text-sm"
						initialSelectedId="system_contacts"
						initialExpandedItems={["system_contacts", "event_leads"]}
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
										onClick={() =>
											handleFileSelect(coordinator, coordinator.name)
										}
									>
										<p className="font-mono text-green-300">
											{coordinator.id}.sys
										</p>
									</File>
								))}
							</Folder>
							<Folder element="event_directors" value="event_directors">
								{eventDirector.map((director) => (
									<File
										key={director.id}
										value={director.id}
										fileIcon={
											<span className="glow-text text-green-400">▸</span>
										}
										onClick={() => handleFileSelect(director, director.name)}
									>
										<p className="font-mono text-green-300">
											{director.id}.sys
										</p>
									</File>
								))}
							</Folder>
						</Folder>
						<Folder element="event_leads" value="event_leads">
							<Folder element="TECHNICAL" value="TECHNICAL">
								{technical.map((head) => (
									<Folder key={head.id} element={head.name} value={head.id}>
										<File
											key={head.heads[0].id}
											value={head.heads[0].id}
											fileIcon={
												<span className="glow-text text-green-400">▸</span>
											}
											onClick={() =>
												handleFileSelect(head.heads[0], head.name)
											}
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
											onClick={() =>
												handleFileSelect(head.heads[0], head.name)
											}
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
											onClick={() =>
												handleFileSelect(head.heads[0], head.name)
											}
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
											onClick={() =>
												handleFileSelect(head.heads[0], head.name)
											}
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
											onClick={() =>
												handleFileSelect(head.heads[0], head.name)
											}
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
											onClick={() =>
												handleFileSelect(head.heads[0], head.name)
											}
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
											onClick={() =>
												handleFileSelect(head.heads[0], head.name)
											}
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
											onClick={() =>
												handleFileSelect(head.heads[0], head.name)
											}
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
									window.open(
										"https://www.instagram.com/sristi.jgec?igsh=MWd1MmVmb3ZvdTFyNw==",
										"_blank"
									);
								}}
							>
								<p className="font-mono text-green-300">instagram.sys</p>
							</File>
							<File
								value="social_media"
								fileIcon={<span className="glow-text text-green-400">▸</span>}
								onClick={() => {
									window.open("https://discord.gg/nhCcKdUD", "_blank");
								}}
							>
								<p className="font-mono text-green-300">discord.sys</p>
							</File>
							<File
								value="social_media"
								fileIcon={<span className="glow-text text-green-400">▸</span>}
								onClick={() => {
									window.open(
										"https://www.facebook.com/share/1D6E7kurKG/",
										"_blank"
									);
								}}
							>
								<p className="font-mono text-green-300">facebook.sys</p>
							</File>
							<File
								value="social_media"
								fileIcon={<span className="glow-text text-green-400">▸</span>}
								onClick={() => {
									window.open(
										"https://www.linkedin.com/company/sristi-jgec/",
										"_blank"
									);
								}}
							>
								<p className="font-mono text-green-300">linkedin.sys</p>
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
					{selectedFile ? (
						<div className="flex items-center gap-1 rounded border border-green-500/30 bg-green-500/10 px-2 py-1 md:gap-2 md:px-3">
							<span className="glow-text text-sm text-green-400 md:text-base">▸</span>
							<span className="max-w-[120px] truncate font-mono text-xs text-green-300 sm:max-w-none md:text-sm">
								{selectedFile.id}.sys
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
					) : (
						<div className="flex items-center gap-1 px-2 py-1 md:gap-2 md:px-3">
							<span className="glow-text text-sm text-green-400 md:text-base"></span>
							<span className="ml-2 font-mono text-xs text-green-300 md:text-sm">
								SRISTI_CONTACTS TERMINAL
							</span>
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
									{selectedEvent !== "" ? (
										<span className="ml-2 break-all text-green-200">
											&quot;
											{selectedEvent}-{selectedFile.data.role}
											&quot;
										</span>
									) : (
										<span className="ml-2 break-all text-green-200">
											&quot;
											{selectedFile.data.role}
											&quot;
										</span>
									)}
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
										{selectedEvent === "" ? (
											<p className="mb-3 text-xs text-green-500 md:mb-4 md:text-sm">
												{selectedFile.data.role}
											</p>
										) : (
											<p className="mb-3 text-xs text-green-500 md:mb-4 md:text-sm">
												{selectedFile.data.role}: {selectedEvent}
											</p>
										)}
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
								<span className="font-mono text-green-300">
									<a href="mailto:support@sristi.tech">support@sristi.tech</a>
								</span>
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
