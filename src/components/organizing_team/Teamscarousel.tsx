import React from "react";
import TeamCard, { Team } from "../common/TeamCard";
import {
	Carousel,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from "../ui/carousel2";

import Fade from "embla-carousel-fade";

const Teamscarousel = ({ data }: { data: Team[] }) => {
	return (
		<Carousel
			className="mx-auto w-full max-w-[300px] md:hidden"
			plugins={[
				Fade({
					// active: true,
					active: true,
				}),
			]}
		>
			<CarouselContent>
				{data.map((team, index) => (
					<CarouselItem key={index} className="flex justify-center">
						<TeamCard team={team} />
					</CarouselItem>
				))}
			</CarouselContent>
			<CarouselPrevious />
			<CarouselNext />
		</Carousel>
	);
};

export default Teamscarousel;
