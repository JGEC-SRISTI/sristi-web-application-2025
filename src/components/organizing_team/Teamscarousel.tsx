import React, { memo } from "react";
import TeamCard, { Team } from "../common/TeamCard";
import {
	Carousel,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from "../ui/carousel2";

import Fade from "embla-carousel-fade";

interface TeamscarouselProps {
	data: Team[];
}

const Teamscarousel: React.FC<TeamscarouselProps> = memo(({ data }) => {
	return (
		<Carousel
			className="xs:max-w-[300px] relative mx-auto w-full max-w-[280px] sm:hidden"
			plugins={[
				Fade({
					// active: true,
					active: true,
				}),
			]}
			opts={{
				loop: true,
				skipSnaps: false,
			}}
		>
			<CarouselContent>
				{data.map((team, index) => (
					<CarouselItem key={`${team.name}-${index}`} className="flex justify-center">
						<TeamCard team={team} />
					</CarouselItem>
				))}
			</CarouselContent>
			<CarouselPrevious className="absolute top-1/2 -left-6 -translate-y-1/2" />
			<CarouselNext className="absolute top-1/2 -right-6 -translate-y-1/2" />
		</Carousel>
	);
});

Teamscarousel.displayName = "Teamscarousel";

export default Teamscarousel;
