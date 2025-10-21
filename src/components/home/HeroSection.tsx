"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import DecryptedText from "@/components/custom/DecryptedText";
import MatrixCountdown2 from "@/components/custom/MatrixCountdown2";

const Text = React.memo(({ text }: { text: string }) => (
	<DecryptedText speed={100} maxIterations={20} text={text} />
));
Text.displayName = "Text";

const HeroSection = React.forwardRef<HTMLElement>((props, ref) => {
    return (
        <section
            id="hero"
            ref={ref}
            className="relative flex h-dvh w-dvw justify-center text-center text-white"
        >
            <div className="bg-background/20 absolute top-0 left-0 -z-1 h-full w-full overflow-hidden"></div>
            <div className="absolute top-0 left-0 -z-1 h-full w-full">
                <div
                    style={{
                        clipPath: "polygon(42% 78%, 47% 91%, 100% 91%, 100% 100%, 0 100%, 0 78%)",
                    }}
                    className="relative h-full w-full bg-green-600"
                >
                    <div
                        style={{
                            clipPath: "polygon(41% 78%, 46% 91%, 100% 91%, 100% 99.5%, 0 99.5%, 0 78%)",
                        }}
                        className="bg-background absolute top-[1px] right-0 bottom-1 left-[0px] h-full w-full"
                    >
                        <div className="absolute bottom-3 left-10 space-y-6 text-left font-[bbh] text-3xl tracking-wider text-lime-400">
                            <h1>North Bengal&apos;s</h1>
                            <h1>Biggest &nbsp;&nbsp;Techno-management &nbsp;&nbsp;Fest</h1>
                        </div>
                    </div>
                </div>
            </div>
            <div className="absolute top-[75%] left-[47%] flex h-[16%] w-1/2 items-center justify-center gap-3">
                <div className="text-left font-[sourcecode]">
                    <h1>Transmission Incoming</h1>
                    <h1>Event Horizon 26 NOV</h1>
                </div>
                <MatrixCountdown2 />
            </div>
            <div className="flex w-full max-w-6xl flex-col items-center justify-center px-4 lg:items-center lg:px-0">
                <div className="flex flex-col space-y-4 lg:items-center">
                    <h1 className="text-left font-[sourcecode] md:text-3xl">
                        <Text text="Jalpaiguri Government Engineering College" />
                    </h1>
                    <h1 className="font-[bbh] text-zinc-300/75 md:text-3xl">
                        <Text text="Presents" />
                    </h1>
                    <h1 className="text-center font-[neo] text-5xl font-bold tracking-wider text-lime-300 md:text-8xl lg:text-left">
                        <Text text="SRISTI" />
                        <span className="font-[bbh] text-5xl font-semibold text-white">
                            <Text text="2k25" />
                        </span>
                    </h1>
                    <Button
                        variant="outline"
                        size={"lg"}
                        className="cursor-pointer border-green-400 font-[sourcecode] text-lg text-green-300 hover:bg-green-400/20"
                    >
                        Register Now
                    </Button>
                </div>
            </div>
        </section>
    );
});

HeroSection.displayName = "HeroSection";
export default HeroSection;