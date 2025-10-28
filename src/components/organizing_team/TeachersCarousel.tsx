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

const TeachersCarousel = ({ data }: { data: Team[] }) => {
	return (
		<Carousel
			className="xs:max-w-[300px] relative mx-auto w-full max-w-[280px] sm:hidden"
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
			<CarouselPrevious className="absolute top-1/2 -left-6 -translate-y-1/2" />
			<CarouselNext className="absolute top-1/2 -right-6 -translate-y-1/2" />
		</Carousel>
	);
};
export default TeachersCarousel;
