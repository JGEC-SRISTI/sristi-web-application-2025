"use client";

import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HeroVideoDialogDemo } from "@/components/custom/VideoDialog";
import { BGPattern } from "../bg-pattern";
import { HeroVideoDialog } from "../ui/hero-video-dialog";

// Register the GSAP ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const ThemeSection = React.forwardRef<HTMLElement>((props, ref) => {
  const videoContainerRef = useRef<HTMLDivElement | null>(null);
  // 1. Add a new ref for the text you want to animate
  const matrixTextRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // 2. Get all the elements we need to animate
    const sectionEl = ref && "current" in ref ? ref.current : null;
    const videoEl = videoContainerRef.current;
    const textEl = matrixTextRef.current;

    // Guard clause to make sure all elements are available
    if (!sectionEl || !videoEl || !textEl) return;

    const ctx = gsap.context(() => {
      // --- ANIMATION 1: The Original Video Scale-in ---
      // This animation plays as the section scrolls into view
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
            end: "center center", // It finishes when the section center hits the viewport center
            scrub: 1,
          },
        }
      );

      // --- ANIMATION 2: Pinning and Text Animation ---
      // This creates a new timeline for the pinned animation
      const pinTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionEl,
          // 3. Start this animation exactly when the first one ends
          start: "center center",
          // 4. Pin the section
          pin: true,
          // Pin for a scroll distance of 500px
          end: "+=150vh",
          scrub: 1,
          // markers: true, // Uncomment this to debug ScrollTrigger start/end points
        },
      });

      // 5. Add the text animation to the new timeline
      // This animation will scrub as the user scrolls 500px
      pinTl.from(
        textEl,
        {
          x: -100, // Moves "up" since it's rotated -90deg
          opacity: 0,
          ease: "power2.inOut",
        }
      );
      
      // After the timeline is done (scrolled 500px), 
      // the section will automatically unpin and normal scrolling resumes.

    }, ref as React.RefObject<Element>);

    return () => ctx.revert();
  }, [ref]); // Dependencies remain the same

  return (
    <section
      id="theme"
      ref={ref}
      // Increased min-height to give the scroll animation more room to play out
      className="relative flex flex-col w-full h-[150vh] items-center justify-center overflow-hidden text-center font-[sharemono] text-white lg:px-4"
    >
      <BGPattern className="bg-background" variant="grid" mask="none" />
      
      {/* 6. Apply the new ref to the text's parent div */}
      <div ref={matrixTextRef} className="absolute top-1/2 left-4 -rotate-90">
        <h1 className="text-3xl">Matrix Reloaded</h1>
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-center text-center">
        <div ref={videoContainerRef} className="w-full max-w-3xl">
          <h1 className="mb-4 text-center font-[bbh] text-3xl tracking-wider text-lime-400">
            Theme Reveal
          </h1>
          <div className="relative">
                <HeroVideoDialog
                  className="dark:hidden block"
                  animationStyle="top-in-bottom-out"
                  videoSrc="https://www.youtube.com/embed/TS3SBxpN_KQ?si=F9-PF-0_1qeB8qLF"
                  thumbnailSrc="/thumbnails/sristi-2k25-thumb.jpg"
                  thumbnailAlt="Hero Video"
                />
                <HeroVideoDialog
                  className="hidden dark:block"
                  animationStyle="top-in-bottom-out"
                  videoSrc="https://www.youtube.com/embed/TS3SBxpN_KQ?si=F9-PF-0_1qeB8qLF"
                  thumbnailSrc="/thumbnails/sristi-2k25-thumb.jpg"
                  thumbnailAlt="Hero Video"
                />
              </div>
        </div>
      </div>
    </section>
  );
});

ThemeSection.displayName = "ThemeSection";
export default ThemeSection;