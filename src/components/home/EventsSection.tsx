import React, { forwardRef } from "react";
import MagicBento from "../custom/MagicBento";
import MtxButton from "../custom/MtxButton";
import Link from "next/link";
import { MoveRight } from "lucide-react";

const EventsSection = forwardRef<HTMLElement>((props, ref) => {
    return (
        <section ref={ref} id="events" className="relative flex w-full items-center justify-center overflow-hidden py-20 text-center font-[sharemono] text-white lg:px-4">
            <div className="container mx-auto flex max-w-6xl flex-col items-center justify-center text-center">
                <h2 className="mb-6 text-3xl font-bold tracking-widest uppercase md:text-5xl">
                    Upcoming Events
                </h2>
                <div className="text-lg leading-relaxed">
                    <p>Stay tuned for our exciting events happening soon!</p>
                </div>
                <MagicBento glowColor="0, 255, 65" />
                <MtxButton>
                    <Link href="/events" className="flex items-center gap-2">
                        View All Events <MoveRight />
                    </Link>
                </MtxButton>
            </div>
        </section>
    );
});

EventsSection.displayName = "EventsSection";

export default EventsSection;
