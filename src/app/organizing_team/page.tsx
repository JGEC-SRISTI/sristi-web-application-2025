"use client";

import { useState } from "react";
import TeamCard, { Team } from "../../components/common/TeamCard";
import { Animated } from "@/Utils/Animation";
import { Navbar } from "@/components/common/Navbar";
import Teamscarousel from "@/components/organizing_team/Teamscarousel";
import { env } from "@/constatnts/env";
import Loading from "../loading";
import { useSession } from "@/contexts/SessionContext";
// import Navbar from "../../components/common/Navbar";

function TeamMembers() {
	// 🎯 Team Data
	const { loading } = useSession();

	const teachers: Team[] = [
		// Row 1
		{ name: "Teacher", designation: "Member", image: "/Teams/teacher.jpg" },
		{ name: "Teacher", designation: "Member", image: "/Teams/teacher.jpg" },
		{ name: "Teacher", designation: "Member", image: "/Teams/teacher.jpg" },
		{ name: "Teacher", designation: "Member", image: "/Teams/teacher.jpg" },
		{ name: "Teacher", designation: "Member", image: "/Teams/teacher.jpg" },

		// Row 2
		{ name: "Teacher", designation: "Member", image: "/Teams/teacher.jpg" },
		{ name: "Teacher", designation: "Member", image: "/Teams/teacher.jpg" },
	];

	const students: Team[] = [
		// Row 1
		{
			name: "Sourasis Ghatak",
			designation: "Chief Coordinator",
			image: "/Teams/sourasis.jpeg",
		},
		{ name: "Rajdip Pal", designation: "Web Lead", image: "/Teams/rajdip.png" },
		{ name: "Student", designation: "Member", image: "/Teams/student.jpg" },
		{ name: "Student", designation: "Member", image: "/Teams/student.jpg" },
		{ name: "Student", designation: "Member", image: "/Teams/student.jpg" },

		// Row 2
		{ name: "Student", designation: "Member", image: "/Teams/student.jpg" },
		{ name: "Student", designation: "Member", image: "/Teams/student.jpg" },
		{ name: "Student", designation: "Member", image: "/Teams/student.jpg" },
		{ name: "Student", designation: "Member", image: "/Teams/student.jpg" },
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
				<div className="mx-auto mt-14 max-w-7xl space-y-20">
					{selectedCategory === "All" ? (
						<>
							{/* Teachers Section */}
							<div>
								<h2 className="mb-8 text-center text-2xl font-bold text-white">
									Teachers Team
								</h2>
								<Teamscarousel data={teachers} />
								<div className="hidden flex-wrap justify-center gap-8 md:flex">
									{teachers.map((team, index) => (
										<div
											key={`teacher-${index}`}
											className="flex w-full justify-center sm:w-1/2 md:w-1/3 lg:w-1/5"
										>
											<Animated
												initial={{ opacity: 0, y: 40 }}
												whileInView={{ opacity: 1, y: 0 }}
												transition={{
													delay: index * 0.1,
													type: "spring",
													stiffness: 120,
												}}
												viewport={{ once: true, amount: 0.3 }}
											>
												<TeamCard team={team} />
											</Animated>
										</div>
									))}
								</div>
							</div>

							{/* Students Section */}
							<div className="mt-20">
								<h2 className="mb-8 text-center text-2xl font-bold text-white">
									Students Team
								</h2>
								<Teamscarousel data={students} />
								<div className="hidden flex-wrap justify-center gap-8 md:flex">
									{students.map((team, index) => (
										<div
											key={`student-${index}`}
											className="flex w-full justify-center sm:w-1/2 md:w-1/3 lg:w-1/5"
										>
											<Animated
												initial={{ opacity: 0, y: 40 }}
												whileInView={{ opacity: 1, y: 0 }}
												transition={{
													delay: index * 0.1,
													type: "spring",
													stiffness: 120,
												}}
												viewport={{ once: true, amount: 0.3 }}
											>
												<TeamCard team={team} />
											</Animated>
										</div>
									))}
								</div>
							</div>
						</>
					) : (
						<div className="flex flex-wrap justify-center gap-8">
							<Teamscarousel data={filteredEvents} />
							<div className="hidden flex-wrap justify-center gap-8 md:flex">
								{filteredEvents.map((team, index) => (
									<div
										key={`student-${index}`}
										className="flex w-full justify-center sm:w-1/2 md:w-1/3 lg:w-1/5"
									>
										<Animated
											initial={{ opacity: 0, y: 40 }}
											whileInView={{ opacity: 1, y: 0 }}
											transition={{
												delay: index * 0.1,
												type: "spring",
												stiffness: 120,
											}}
											viewport={{ once: true, amount: 0.3 }}
										>
											<TeamCard team={team} />
										</Animated>
									</div>
								))}
							</div>
						</div>
					)}
				</div>
			</main>
		</>
	);
}

export default TeamMembers;
