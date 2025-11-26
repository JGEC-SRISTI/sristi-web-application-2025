"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Play, Pause } from "lucide-react";

type Member = {
	name: string;
	image: string;
};

export default function TeamsPage() {
	const members: Member[] = [
		{ name: "Ayanangshu Dutta", image: "/Teams/mem1.jpeg" },
		{ name: "Rajdip Pal", image: "/organizing-team/rajdip-pal-org.jpg" },
		{ name: "Beprodeep Das", image: "/Teams/mem2.jpeg" },
	];

	const [audio, setAudio] = useState<HTMLAudioElement | null>(null);
	const [isPlaying, setIsPlaying] = useState(false);

	useEffect(() => {
		const a = new Audio("/sounds/hore.dat");
		a.loop = true;
		setAudio(a);
	}, []);

	const toggleMusic = () => {
		if (!audio) return;
		if (isPlaying) {
			audio.pause();
			setIsPlaying(false);
		} else {
			audio.play();
			setIsPlaying(true);
		}
	};

	return (
		<>
			{/* Floating Matrix-style Music Button */}
			<Button
				onClick={toggleMusic}
				className="fixed right-4 bottom-4 z-50 border border-green-500 bg-black text-green-400 transition-all duration-300 hover:bg-green-700 hover:text-black"
			>
				{isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
			</Button>

			<div className="flex min-h-screen w-full flex-col items-center justify-center px-6 py-10 font-mono text-green-400">
				<h1 className="mb-10 text-center font-[bbh] text-5xl font-bold tracking-widest text-green-500">
					WEB LABOURS
				</h1>

				<div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3">
					{members.map((member, index) => (
						<div
							key={index}
							className={`relative flex flex-col items-center rounded-xl border border-green-700 bg-black p-6 transition-transform ${index === 1 ? "scale-110" : "hover:scale-105"}`}
						>
							<Image
								width={428}
								height={428}
								src="/Teams/garland-2.png"
								alt="Decorative Element"
								className="absolute top-[37%] left-1/2 z-10 -translate-x-1/2 -translate-y-1/2 transform opacity-90"
							/>
							<Image
								width={128}
								height={128}
								src={member.image}
								alt={member.name}
								className="h-32 w-32 rounded-full border border-green-600 object-cover"
							/>
							<h2 className="mt-10 font-[sourcecode] text-2xl tracking-wide text-green-400">
								{member.name}
							</h2>
						</div>
					))}
				</div>
			</div>
		</>
	);
}
