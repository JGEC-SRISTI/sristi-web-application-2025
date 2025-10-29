"use client";

import { useState, useMemo, lazy, Suspense, memo } from "react";
// Import the updated Team interface
import TeamCard, { Team } from "../../components/common/TeamCard";
import { Animated } from "@/Utils/Animation";
import { Navbar } from "@/components/common/Navbar";
import { env } from "@/constatnts/env";
import OrganizingTeamSkeleton from "@/components/organizing_team/OrganizingTeamSkeleton";
import { useSession } from "@/contexts/SessionContext";
import TeachersCarousel from "@/components/organizing_team/TeachersCarousel";
import { TEACHERS_DATA, STUDENTS_DATA } from "@/constatnts/organizing-team-data";

// Lazy load the carousel component
const Teamscarousel = lazy(() => import("@/components/organizing_team/Teamscarousel"));

// Loading skeleton for carousel
const CarouselSkeleton = () => (
	<div className="mx-auto h-[350px] w-full max-w-[280px] animate-pulse rounded-md bg-gray-800/50 sm:hidden" />
);

function TeamMembers() {
	// 🎯 Team Data - now imported from constants
	const { loading } = useSession();
	const [selectedCategory, setSelectedCategory] = useState<string>("Students Team");

	const categories = useMemo(() => ["Students Team", "Teachers Team"], []);

	// Memoize filtered events to prevent unnecessary recalculations
	const filteredEvents = useMemo(
		() => (selectedCategory === "Teachers Team" ? TEACHERS_DATA : STUDENTS_DATA),
		[selectedCategory]
	);

	env.ENV_STATE === "dev" && console.log(filteredEvents);

	if (loading) return <OrganizingTeamSkeleton />;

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
									<Suspense fallback={<CarouselSkeleton />}>
										<Teamscarousel data={TEACHERS_DATA} />
									</Suspense>

									<div className="mt-4 hidden grid-cols-1 gap-6 sm:grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
										{TEACHERS_DATA.map((team, index) => (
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
									<Suspense fallback={<CarouselSkeleton />}>
										<Teamscarousel data={STUDENTS_DATA} />
									</Suspense>

									<div className="mt-4 hidden grid-cols-1 gap-6 sm:grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
										{STUDENTS_DATA.map((team, index) => (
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
								<Suspense fallback={<CarouselSkeleton />}>
									{selectedCategory === "Teachers Team" && (
										<TeachersCarousel data={filteredEvents} />
									)}
									{selectedCategory === "Students Team" && (
										<Teamscarousel data={filteredEvents} />
									)}
								</Suspense>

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

// Memoize the component to prevent unnecessary re-renders
export default memo(TeamMembers);
