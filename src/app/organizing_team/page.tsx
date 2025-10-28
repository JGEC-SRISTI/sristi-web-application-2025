"use client";

import { useState } from "react";
// Import the updated Team interface
import TeamCard, { Team } from "../../components/common/TeamCard";
import { Animated } from "@/Utils/Animation";
import { Navbar } from "@/components/common/Navbar";
import Teamscarousel from "@/components/organizing_team/Teamscarousel";
import { env } from "@/constatnts/env";
import Loading from "../loading";
import { useSession } from "@/contexts/SessionContext";
import { link } from "fs";
import TeachersCarousel from "@/components/organizing_team/TeachersCarousel";
// import Navbar from "../../components/common/Navbar";

function TeamMembers() {
	// 🎯 Team Data
	const { loading } = useSession();

	// Updated 'teachers' array to use 'original' and 'agent'
	const teachers: Team[] = [
		// Row 1
		{
			name: "Dr. Sudip Mondal",
			designation: "Co-ordinator",
			original: "/teachers-team/sudip-mondal.jpeg",
			type: "faculty",
			agent: "/organizing-team/agent.jpg",
		},
		{
			name: "Smt. Gopa Mondal",
			designation: "Member",
			type: "faculty",
			original: "/teachers-team/gopa-mondal.jpeg",
			agent: "/organizing-team/agent.jpg",
		},
		{
			name: "Dr. Samir Das",
			designation: "Member",
			type: "faculty",
			original: "/teachers-team/samir-das.jpg",
			agent: "/organizing-team/agent.jpg",
		},
		{
			name: "Sri Somnath Dhibar",
			designation: "Member",
			type: "faculty",
			original: "/teachers-team/somnath-dhibar.png",
			agent: "/organizing-team/agent.jpg",
		},
		{
			name: "Dr. Ayan Pramanick",
			designation: "Member",
			type: "faculty",
			original: "/teachers-team/ayan-pramanick.jpeg",
			agent: "/organizing-team/agent.jpg",
		},
		{
			name: "Dr. Sobhraj Halder",
			designation: "Member",
			type: "faculty",
			original: "/teachers-team/sobhraj-halder.jpeg",
			agent: "/organizing-team/agent.jpg",
		},
		{
			name: "Sri Ujjal Dey",
			designation: "Member",
			type: "faculty",
			original: "/teachers-team/ujjal-dey.jpg",
			agent: "/organizing-team/agent.jpg",
		},
		{
			name: "Sri Debjyoti Chatterjee",
			designation: "Member",
			type: "faculty",
			original: "/teachers-team/debjyoti-chatterjee.jpg",
			agent: "/organizing-team/agent.jpg",
		},
	];

	// Updated 'students' array as requested
	const students = [
		{
			name: "Sourasish Ghatak",
			designation: "Chief Coordinator",
			original: "/organizing-team/sourasish-ghatak-org.jpg",
			agent: "/organizing-team/sourasish-ghatak-ag.png",
			className: "object-cover object-top",
			instagram: "https://www.instagram.com/__rajdip_pal__?igsh=MXF4ODZiazN0MHFlOA==",
			facebook: "https://www.facebook.com/share/1CdGEeSgix/",
			linkedin:
				"https://www.linkedin.com/in/sourasish-ghatak-aa3061270?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
		},
		{
			name: "Ankit Ghosh",
			designation: "Chief Coordinator",
			original: "/organizing-team/ankit-ghosh-org.jpg",
			className: "object-cover object-top",
			agent: "/organizing-team/ankit-ghosh-ag.png",
			instagram: "https://www.instagram.com/the.devilincarnate?igsh=MW9oN2xyNWlpd2N3bQ==",
			facebook: "https://www.facebook.com/share/17QHWgGbZJ/",
			linkedin:
				"https://www.linkedin.com/in/ankit-ghosh0529?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
		},
		{
			name: "Md. Toufique",
			designation: "Cashier",
			original: "/organizing-team/md-toufique-org.jpg",
			agent: "/organizing-team/md-toufique-ag.jpg",
			instagram: "",
			facebook: "",
			linkedin:
				"https://www.linkedin.com/in/md-toufique-59b38928a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
		},
		{
			name: "Raj Sarkar",
			designation: "Cashier",
			original: "/organizing-team/raj-sarkar-org.jpg",
			agent: "/organizing-team/raj-sarkar-ag.jpg",
			className: "object-cover object-top",
			instagram: "https://www.instagram.com/raj_sarkar_36?igsh=d25hMGxlZGt3anR1",
			facebook: "https://www.facebook.com/share/1ADY93CEez/",
			linkedin:
				"https://www.linkedin.com/in/raj-sarkar-526713266?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
		},
		{
			name: "Sanglap Halder",
			designation: "Event Director",
			original: "/organizing-team/sanglap-halder-org.jpg",
			agent: "/organizing-team/sanglap-halder-ag.png",
			instagram:
				"https://www.instagram.com/sanglaphalder/?utm_source=qr&igsh=N2F2N2w4M2kzcGE5#",
			facebook: "https://www.facebook.com/sanglap.halder.2025/",
			linkedin: "http://www.linkedin.com/in/sanglap-halder",
		},
		{
			name: "Avik Halder",
			designation: "Event Director",
			original: "/organizing-team/avik-halder-org.jpg",
			agent: "/organizing-team/avik-halder-ag.png",
			instagram: "https://www.instagram.com/__aviy__?igsh=dDAzOHRnenpqdXo0",
			facebook: "https://www.facebook.com/share/1CK8H5z9V6/",
			linkedin:
				"https://www.linkedin.com/in/avikhalderjgec?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
		},
		{
			name: "Ayantika Ghosh",
			designation: "Sponsor Head",
			original: "/organizing-team/ayantika-ghosh-org.jpg",
			agent: "/organizing-team/ayantika-ghosh-ag.png",
			instagram: "https://www.instagram.com/_ghosh_ayantika?igsh=dmR5aGs2cmt3dG02",
			facebook: "https://www.facebook.com/share/17BNKgtX2n/",
			linkedin:
				"https://www.linkedin.com/in/ayantika-ghosh-16666127b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
		},
		{
			name: "Aman Mishra",
			designation: "Event Director",
			original: "/organizing-team/aman-mishra-org.jpg",
			agent: "/organizing-team/aman-mishra-ag.png",
			instagram: "https://www.instagram.com/mishraaman9920?igsh=MTI4azZxbnBiNW0wZw==",
			facebook: "https://www.facebook.com/share/19wNSrpAbH/",
			linkedin:
				"https://www.linkedin.com/in/aman-mishra-179aa2291?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
		},
		{
			name: "Samarjit Santra",
			designation: "Sponsor Head",
			original: "/organizing-team/samarjit-santra-org.jpg",
			agent: "/organizing-team/samarjit-santra-ag.png",
			instagram: "https://www.instagram.com/ss295ac8?igsh=cWJlZGU3aWQ1dXR6",
			facebook: "https://www.facebook.com/share/1QKMBj6DhL/",
			linkedin:
				"https://www.linkedin.com/in/samarjit-santra-87339924b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
		},
		{
			name: "Arunima Pradhan",
			designation: "Outreach Head",
			original: "/organizing-team/arunima-pradhan-org.jpg",
			agent: "/organizing-team/arunima-pradhan-ag.png",
			className: "object-cover object-left ",
			instagram: "https://www.instagram.com/arunimaa7145?igsh=MTU2ZXBnZzU3cm13Yg==",
			facebook: "https://www.facebook.com/share/19sA1vAEEQ/",
			linkedin:
				"https://www.linkedin.com/in/arunima-pradhan-758a98290?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
		},
		{
			name: "Akash Mondal",
			designation: "Outreach Head",
			original: "/organizing-team/akash-mandal-org.jpg",
			agent: "/organizing-team/akash-mandal-ag.png",
			instagram: "https://www.instagram.com/l_am_akash_62?igsh=MWF0d3ozZXVyZzM5aw==",
			facebook: "https://www.facebook.com/share/16VSrpcCJs/",
			linkedin:
				"https://www.linkedin.com/in/akash-mandal-9a294b2a5?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
		},
		{
			name: "Rajdip Pal",
			designation: "Web Lead",
			original: "/organizing-team/rajdip-pal-org.jpg",
			agent: "/organizing-team/rajdip-pal-ag.png",
			instagram: "https://www.instagram.com/__rajdip_pal__?igsh=MXF4ODZiazN0MHFlOA==",
			facebook: "https://www.facebook.com/share/17mPyMDYts/",
			linkedin:
				"https://www.linkedin.com/in/rajdip-pal?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
		},
		{
			name: "Rahul Das",
			designation: "Logistic Head",
			original: "/organizing-team/rahul-das-org.jpg",
			agent: "/organizing-team/rahul-das-ag.png",
			instagram: "https://www.instagram.com/orionic_nebula/",
			facebook: "",
			linkedin:
				"https://www.linkedin.com/in/rahul-das-653a921a5?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
		},
		{
			name: "Gourav Rajak",
			designation: "Logistic Head",
			original: "/organizing-team/gourav-rajak-org.jpg",
			agent: "/organizing-team/gourav-rajak-ag.png",
			instagram: "https://www.instagram.com/kumar_gourav2005?igsh=MWdqd2tyMmNzczN4eg==",
			facebook: "",
			linkedin:
				"https://www.linkedin.com/in/gourav-rajak-11b5a3290?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
		},
		{
			name: "Chaiti Sen",
			designation: "Design & Decoration Head",
			original: "/organizing-team/chaiti-sen-org.jpg",
			agent: "/organizing-team/chaiti-sen-ag.png",
			instagram: "https://www.instagram.com/chaiti666?igsh=ZWo5MHZlZTRsODhm",
			facebook: "https://www.facebook.com/share/16erU1rK9Q/",
			linkedin:
				"https://www.linkedin.com/in/chaiti-sen-9b3520288?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
		},
		{
			name: "Sounak Chaudhury",
			designation: "Design & Decoration Head",
			original: "/organizing-team/sounak-chaudhury-org.jpg",
			agent: "/organizing-team/sounak-chaudhury-ag.png",
			instagram: "",
			facebook: "https://www.facebook.com/profile.php?id=100074124392551",
			linkedin:
				"https://www.linkedin.com/in/sounak-chaudhury-5b488a301?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
		},
		{
			name: "Sudatta Pradhan",
			designation: "Social Media Head",
			original: "/organizing-team/sudatta-pradhan-org.jpg",
			agent: "/organizing-team/sudatta-pradhan-ag.png",
			instagram: "https://www.instagram.com/spradhan413?igsh=MXRoZnF4eTBsdXo1ZA==",
			facebook: "https://www.facebook.com/share/19xhxZzTNu/",
			linkedin:
				"https://www.linkedin.com/in/sudatta-pradhan-112a98290?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
		},
		{
			name: "Sayanti Dhara",
			designation: "Social Media Head",
			original: "/organizing-team/sayanti-dhara-org.jpg",
			agent: "/organizing-team/sayanti-dhara-ag.png",
			instagram: "",
			facebook: "",
			linkedin: "https://www.linkedin.com/in/sayanti-dhara-2a7a99290",
		},
		{
			name: "Pradip Kr. Roy",
			designation: "Production Head",
			original: "/organizing-team/pradip-kr-roy-org.jpg",
			agent: "/organizing-team/pradip-kr-roy-ag.png",
			instagram: "https://www.instagram.com/pradip__kumar__roy?igsh=MTB4dDNtdmN4YTR1Ng==",
			facebook: "",
			linkedin:
				"https://www.linkedin.com/in/pradip-kumar-roy-14b659291?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
		},
		{
			name: "Prerana Roy Bakshi",
			designation: "Production Head",
			original: "/organizing-team/prerana-roy-bakshi-org.jpg",
			agent: "/organizing-team/prerana-roy-bakshi-ag.png",
			instagram: "https://www.instagram.com/prerana__9220?igsh=aGkwcWEya3lzdnY0",
			facebook: "https://www.facebook.com/share/171ZChk1wC/",
			linkedin:
				"https://www.linkedin.com/in/prerana-roy-bakshi-233008299?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
		},
	];

	const categories = ["Students Team", "Teachers Team"];

	const [selectedCategory, setSelectedCategory] = useState<string>("Students Team");

	const filteredEvents = selectedCategory === "Teachers Team" ? teachers : students;

	env.ENV_STATE === "dev" && console.log(filteredEvents);
	if (loading) return <Loading />;
	return (
		<>
			{/* <Navbar /> */}

			<main className="mt-2 mb-2 px-6 py-16 md:mt-10 md:mb-10">
				<div className="mx-auto max-w-7xl text-center font-mono">
					<h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
						Our Team Members
					</h1>
					<p className="text-md mt-4 text-gray-300">
						Discover competitions, workshops, and seminars at{" "}
						<span className="glow font-semibold">SRISTI Techfest</span>.
					</p>
				</div>

				{/* 🔹 Category Filter */}
				<div className="mt-10 flex flex-wrap justify-center gap-3">
					{categories.map((cat) => (
						<button
							key={cat}
							onClick={() => setSelectedCategory(cat)}
							className={`rounded-md border-2 border-[#00FF41] px-5 py-2.5 font-mono text-sm font-medium text-white shadow-[0_0_20px_rgba(0,255,65,0.5)] backdrop-blur-sm transition-all duration-300 ${
								selectedCategory === cat
									? "bg-green-600/50 bg-gradient-to-r text-white shadow-lg"
									: "border border-gray-700 bg-[#0D0D0D]/60 text-gray-300 hover:bg-gray-700 hover:text-white"
							}`}
						>
							{cat}
						</button>
					))}
				</div>

				{/* 🔹 Team Grid */}
				<div className="mx-auto mt-14 max-w-7xl">
					{selectedCategory === "All" ? (
						<>
							{/* Teachers Section */}
							<section>
								<h2 className="mb-8 text-center text-2xl font-bold text-white">
									Teachers Team
								</h2>

								{/* Use built-in Teamscarousel for mobile; show grid on sm+ */}
								<div className="mt-8">
									<TeachersCarousel data={teachers} />

									<div className="mt-4 hidden grid-cols-1 gap-6 sm:grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
										{teachers.map((team, index) => (
											<Animated
												key={`teacher-grid-${index}`}
												initial={{ opacity: 0, y: 40 }}
												whileInView={{ opacity: 1, y: 0 }}
												transition={{
													delay: index * 0.06,
													type: "spring",
													stiffness: 120,
												}}
												viewport={{ once: true, amount: 0.3 }}
											>
												<div className="h-full w-full p-2">
													<div className="h-full w-full">
														<TeamCard team={team} />
													</div>
												</div>
											</Animated>
										))}
									</div>
								</div>
							</section>

							{/* Students Section */}
							<section className="mt-16">
								<h2 className="mb-8 text-center text-2xl font-bold text-white">
									Students Team
								</h2>

								{/* Use built-in Teamscarousel for mobile; show grid on sm+ */}
								<div className="mt-8">
									<Teamscarousel data={students} />

									<div className="mt-4 hidden grid-cols-1 gap-6 sm:grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
										{students.map((team, index) => (
											<Animated
												key={`student-grid-${index}`}
												initial={{ opacity: 0, y: 40 }}
												whileInView={{ opacity: 1, y: 0 }}
												transition={{
													delay: index * 0.06,
													type: "spring",
													stiffness: 120,
												}}
												viewport={{ once: true, amount: 0.3 }}
											>
												<div className="h-full w-full p-2">
													<div className="h-full w-full">
														<TeamCard team={team} />
													</div>
												</div>
											</Animated>
										))}
									</div>
								</div>
							</section>
						</>
					) : (
						<div>
							{/* Use built-in Teamscarousel for mobile; show grid on sm+ */}
							<div className="mt-20">
								{selectedCategory === "Teachers Team" && (
									<TeachersCarousel data={filteredEvents} />
								)}
								{selectedCategory === "Students Team" && (
									<Teamscarousel data={filteredEvents} />
								)}

								<div className="mt-4 hidden grid-cols-1 gap-6 sm:grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
									{filteredEvents.map((team, index) => (
										<Animated
											key={`filtered-grid-${index}`}
											initial={{ opacity: 0, y: 40 }}
											whileInView={{ opacity: 1, y: 0 }}
											transition={{
												delay: index * 0.06,
												type: "spring",
												stiffness: 120,
											}}
											viewport={{ once: true, amount: 0.3 }}
										>
											<div className="h-full w-full p-2">
												<div className="h-full w-full">
													<TeamCard team={team} />
												</div>
											</div>
										</Animated>
									))}
								</div>
							</div>
						</div>
					)}
				</div>
			</main>
		</>
	);
}

export default TeamMembers;
