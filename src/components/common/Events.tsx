import React from "react";
import MagicBento from "../custom/MagicBento";
import MtxButton from "../custom/MtxButton";
import { Link } from "lucide-react";

const Events = () => {
	return (
		<section className="relative flex w-full items-center justify-center overflow-hidden px-4 py-20 text-center font-[sharemono] text-white">
			<div className="z-10 container mx-auto flex max-w-6xl flex-col items-center justify-center px-4 text-center">
				<h2 className="mb-6 text-3xl font-bold tracking-widest uppercase md:text-5xl">
					Upcoming Events
				</h2>
				<div className="text-lg leading-relaxed">
					<p>Stay tuned for our exciting events happening soon!</p>
				</div>
				<MagicBento glowColor="0, 255, 65" />
				<MtxButton>
					<Link href="/events">View All Events</Link>
				</MtxButton>
			</div>
		</section>
	);
};

export default Events;
