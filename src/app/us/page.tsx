"use client";

import { useState } from "react";
import TeamCard, { Team } from "../../components/common/TeamCard";
import { Animated } from "@/Utils/Animation";
import { Button } from "@/components/ui/button";
import RotatingBorder from "@/components/ui/rotating-border";

function TeamMembers() {
	// 🎯 Team Data

	const teachers: Team[] = [
		// Row 1
		{ name: "Teacher", designation: "Member", image: "/Teams/anish.jpg" },
		{ name: "Teacher", designation: "Member", image: "/Teams/anish.jpg" },
		{ name: "Teacher", designation: "Member", image: "/Teams/anish.jpg" },
		{ name: "Teacher", designation: "Member", image: "/Teams/anish.jpg" },
		{ name: "Teacher", designation: "Member", image: "/Teams/anish.jpg" },

		// Row 2
		{ name: "Teacher", designation: "Member", image: "/Teams/anish.jpg" },
		{ name: "Teacher", designation: "Member", image: "/Teams/anish.jpg" },
	];

	const students: Team[] = [
		// Row 1
		{ name: "Anish Dey", designation: "Nothing", image: "/Teams/anish.jpg" },
		{ name: "Student", designation: "Member", image: "/Teams/anish.jpg" },
		{ name: "Student", designation: "Member", image: "/Teams/anish.jpg" },
		{ name: "Student", designation: "Member", image: "/Teams/anish.jpg" },
		{ name: "Student", designation: "Member", image: "/Teams/anish.jpg" },

		// Row 2
		{ name: "Student", designation: "Member", image: "/Teams/anish.jpg" },
		{ name: "Student", designation: "Member", image: "/Teams/anish.jpg" },
		{ name: "Student", designation: "Member", image: "/Teams/anish.jpg" },
		{ name: "Student", designation: "Member", image: "/Teams/anish.jpg" },
	];

	const categories = ["All", "Teachers Team", "Students Team"];

	const [selectedCategory, setSelectedCategory] = useState<string>("All");

	const filteredEvents =
		selectedCategory === "All"
			? [...teachers, ...students]
			: selectedCategory === "Teachers Team"
				? teachers
				: students;

	return (
		<main className="min-h-screen px-6 py-16">
			<div className="mx-auto max-w-7xl text-center">
				<h1 className="font-[sourcecode] text-4xl font-extrabold tracking-tight text-white drop-shadow-lg drop-shadow-amber-600 sm:text-5xl">
					✨ Our Team Members
				</h1>
				<p className="mt-4 font-[sourcecode] text-lg text-gray-300 drop-shadow-xl drop-shadow-emerald-200">
					Discover competitions, workshops, and seminars at{" "}
					<span className="font-bold text-green-400">SRISTI Techfest</span>.
				</p>
			</div>

			{/* 🔹 Category Filter */}
			<div className="mt-10 flex flex-wrap justify-center gap-3">
				{categories.map((cat) => (
					<Button
						key={cat}
						type="button"
						onClick={() => setSelectedCategory(cat)}
						className={`rounded-md border-2 border-[#00FF41] px-5 py-2.5 font-mono text-sm font-medium text-white shadow-[0_0_20px_rgba(0,255,65,0.5)] backdrop-blur-sm transition-all duration-300 ${
							selectedCategory === cat
								? "bg-green-600/50 text-white shadow-lg"
								: "border border-gray-700 bg-[#0D0D0D]/60 text-gray-300 hover:bg-gray-700 hover:text-white"
						}`}
					>
						{cat}
					</Button>
				))}
			</div>

			{/* 🔹 Team Grid */}
			<div className="mx-auto mt-14 max-w-7xl space-y-20">
				{selectedCategory === "All" ? (
					<>
						{/* Teachers Section */}
						<div>
							<h2 className="mb-8 text-center font-[sourcecode] text-3xl font-extrabold text-white drop-shadow-lg drop-shadow-amber-700">
								Teachers Team
							</h2>

							<div className="flex flex-wrap justify-center gap-8">
								{teachers.map((team, index) => (
									<div
										key={`teacher-${index}`}
										className="flex w-fit justify-center sm:w-1/2 md:w-1/3 lg:w-1/5"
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
								🎓 Students Team
							</h2>

							<div className="flex flex-wrap justify-center gap-8">
								{students.map((team, index) => (
									<div
										key={`student-${index}`}
										className="flex w-fit justify-center sm:w-1/2 md:w-1/3 lg:w-1/5"
									>
										<Animated
											initial={{ opacity: 0, y: 40 }}
											whileInView={{ opacity: 1, y: 0 }}
											transition={{
												delay: index * 0.1,
												type: "spring",
												stiffness: 120,
											}}
											type="slideUp"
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
						{filteredEvents.length > 0 ? (
							filteredEvents.map((team, index) => (
								<div
									key={index}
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
							))
						) : (
							<p className="col-span-full text-center text-gray-400">
								No events found in this category.
							</p>
						)}
					</div>
				)}
			</div>
		</main>
	);
}

export default TeamMembers;
