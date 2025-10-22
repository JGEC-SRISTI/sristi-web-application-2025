"use client";

import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HeroVideoDialogDemo } from "@/components/custom/VideoDialog";
import { BGPattern } from "../bg-pattern";

gsap.registerPlugin(ScrollTrigger);

const ThemeSection = React.forwardRef<HTMLElement>((props, ref) => {
  const videoContainerRef = useRef<HTMLDivElement | null>(null);
  const matrixTextRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const sectionEl = ref && "current" in ref ? ref.current : null;
    const videoEl = videoContainerRef.current;
    const textEl = matrixTextRef.current;

    if (!sectionEl || !videoEl || !textEl) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        videoEl,
        {
          scale: 2,
          opacity: 1,
        },
        {
          scale: 1,
          opacity: 1,
          ease: "power1",
          scrollTrigger: {
            trigger: sectionEl,
            start: "top bottom",
            end: "center center",
            scrub: 1,
          },
        }
      );

      const pinTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionEl,
          start: "center center",
          pin: true,
          end: "+=150vh",
          scrub: 1,
        },
      });

      pinTl.from(textEl, {
        x: -100,
        opacity: 0,
        ease: "none",
      });
    }, ref as React.RefObject<Element>);

    return () => ctx.revert();
  }, [ref]);

  return (
    <section
      id="theme"
      ref={ref}
      className="relative flex flex-col w-full h-[150vh] items-center justify-center overflow-hidden text-center font-[sharemono] text-white lg:px-4"
    >
      <BGPattern className="bg-background" variant="grid" mask="none" />

      <div ref={matrixTextRef} className="absolute top-1/2 left-4 -rotate-90">
        <h1 className="text-3xl">Matrix Reloaded</h1>
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-center text-center">
        <div ref={videoContainerRef} className="w-full max-w-3xl">
          <h1 className="mb-4 text-center font-[bbh] text-3xl tracking-wider text-lime-400">
            Theme Reveal
          </h1>
          <HeroVideoDialogDemo />
        </div>
      </div>
    </section>
  );
});

ThemeSection.displayName = "ThemeSection";
export default ThemeSection;
