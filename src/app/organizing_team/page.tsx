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
// import Navbar from "../../components/common/Navbar";

function TeamMembers() {
    // 🎯 Team Data
    const { loading } = useSession();

    // Updated 'teachers' array to use 'original' and 'agent'
    const teachers: Team[] = [
        // Row 1
        { name: "Teacher", designation: "Member", original: "/Teams/teacher.jpg", agent: "/organizing-team/agent.jpg" },
        { name: "Teacher", designation: "Member", original: "/Teams/teacher.jpg", agent: "/organizing-team/agent.jpg" },
        { name: "Teacher", designation: "Member", original: "/Teams/teacher.jpg", agent: "/organizing-team/agent.jpg" },
        { name: "Teacher", designation: "Member", original: "/Teams/teacher.jpg", agent: "/organizing-team/agent.jpg" },
        { name: "Teacher", designation: "Member", original: "/Teams/teacher.jpg", agent: "/organizing-team/agent.jpg" },

        // Row 2
        { name: "Teacher", designation: "Member", original: "/Teams/teacher.jpg", agent: "/organizing-team/agent.jpg" },
        { name: "Teacher", designation: "Member", original: "/Teams/teacher.jpg", agent: "/organizing-team/agent.jpg" },
    ];

    // Updated 'students' array as requested
    const students = [
    {
        name: "Sourasish Ghatak",
        designation: "Chief Coordinator",
        original: "/organizing-team/sourasish-ghatak-org.jpg",
        agent: "/organizing-team/sourasish-ghatak-ag.jpg",
    },
    {
        name: "Ankit Ghosh",
        designation: "Chief Coordinator",
        original: "/organizing-team/ankit-ghosh-org.jpg",
        agent: "/organizing-team/ankit-ghosh-ag.jpg",
    },
    {
        name: "Md. Toufique",
        designation: "Cashier",
        original: "/organizing-team/md-toufique-org.jpg",
        agent: "/organizing-team/md-toufique-ag.jpg",
    },
    {
        name: "Raj Sarkar",
        designation: "Cashier",
        original: "/organizing-team/raj-sarkar-org.jpg",
        agent: "/organizing-team/raj-sarkar-ag.jpg",
    },
    {
        name: "Sanglap Halder",
        designation: "Event Director",
        original: "/organizing-team/sanglap-halder-org.jpg",
        agent: "/organizing-team/sanglap-halder-ag.jpg",
    },
    {
        name: "Avik Halder",
        designation: "Event Director",
        original: "/organizing-team/avik-halder-org.jpg",
        agent: "/organizing-team/avik-halder-ag.jpg",
    },
    {
        name: "Aman Mishra",
        designation: "Event Director",
        original: "/organizing-team/aman-mishra-org.jpg",
        agent: "/organizing-team/aman-mishra-ag.jpg",
    },
    {
        name: "Ayantika Ghosh",
        designation: "Sponsor Head",
        original: "/organizing-team/ayantika-ghosh-org.jpg",
        agent: "/organizing-team/ayantika-ghosh-ag.jpg",
    },
    {
        name: "Samarjit Santra",
        designation: "Sponsor Head",
        original: "/organizing-team/samarjit-santra-org.jpg",
        agent: "/organizing-team/samarjit-santra-ag.jpg",
    },
    {
        name: "Arunima Pradhan",
        designation: "Outreach Head",
        original: "/organizing-team/arunima-pradhan-org.jpg",
        agent: "/organizing-team/arunima-pradhan-ag.jpg",
    },
    {
        name: "Akash Mandal",
        designation: "Outreach Head",
        original: "/organizing-team/akash-mandal-org.jpg",
        agent: "/organizing-team/akash-mandal-ag.jpg",
    },
    {
        name: "Rajdip Pal",
        designation: "Web Lead",
        original: "/organizing-team/rajdip-pal-org.jpg",
        agent: "/organizing-team/rajdip-pal-ag.jpg",
    },
    {
        name: "Rahul Das",
        designation: "Logistic Head",
        original: "/organizing-team/rahul-das-org.jpg",
        agent: "/organizing-team/rahul-das-ag.jpg",
    },
    {
        name: "Gourav Rajak",
        designation: "Logistic Head",
        original: "/organizing-team/gourav-rajak-org.jpg",
        agent: "/organizing-team/gourav-rajak-ag.jpg",
    },
    {
        name: "Chaiti Sen",
        designation: "Design & Decoration Head",
        original: "/organizing-team/chaiti-sen-org.jpg",
        agent: "/organizing-team/chaiti-sen-ag.jpg",
    },
    {
        name: "Sounak Chaudhury",
        designation: "Design & Decoration Head",
        original: "/organizing-team/sounak-chaudhury-org.jpg",
        agent: "/organizing-team/sounak-chaudhury-ag.jpg",
    },
    {
        name: "Sudatta Pradhan",
        designation: "Social Media Head",
        original: "/organizing-team/sudatta-pradhan-org.jpg",
        agent: "/organizing-team/sudatta-pradhan-ag.jpg",
    },
    {
        name: "Sayanti Dhara",
        designation: "Social Media Head",
        original: "/organizing-team/sayanti-dhara-org.jpg",
        agent: "/organizing-team/sayanti-dhara-ag.jpg",
    },
    {
        name: "Pradip Kr. Roy",
        designation: "Production Head",
        original: "/organizing-team/pradip-kr-roy-org.jpg",
        agent: "/organizing-team/pradip-kr-roy-ag.jpg",
    },
    {
        name: "Prerana Roy Bakshi",
        designation: "Production Head",
        original: "/organizing-team/prerana-roy-bakshi-org.jpg",
        agent: "/organizing-team/prerana-roy-bakshi-ag.jpg",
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
                                        key={`student-${index}`} // Note: key might not be unique if teams have same index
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