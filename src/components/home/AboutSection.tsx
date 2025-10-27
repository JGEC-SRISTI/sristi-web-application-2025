"use client";

import { useRef, useEffect, useState, forwardRef } from "react";
import Cubes from "../custom/Cubes";
import { BGPattern } from "../bg-pattern";
import Image from "next/image";

// --- A simple Typewriter hook ---
const useTypewriter = (
  text: string,
  speed: number = 50,
  start: boolean = true
) => {
  const [displayedText, setDisplayedText] = useState("");
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    if (!start) return;
    let i = 0;
    setDisplayedText(""); // Reset on text change
    setIsDone(false);

    const typing = setInterval(() => {
      if (i < text.length) {
        setDisplayedText(text.substring(0, i + 1));
        i++;
      } else {
        clearInterval(typing);
        setIsDone(true);
      }
    }, speed);

    return () => clearInterval(typing);
  }, [text, speed, start]);

  return { displayedText, isDone };
};

// --- Updated Content ---
const headingText = "> Query: ABOUT US";
const bodyParagraph =
  "SRISTI has been at the pinnacle of Innovation in JGEC since its inception in 2010. Since then, we have seen hordes of enthusiastic minds, geeks & scholastic masters add to its glory every year.";

// We now use <strong> tags to highlight key numbers.
// These will be styled with Tailwind's `strong:` utility.
const listItems = [
  "<strong class='font-bold text-yellow-300'>13</strong> Years of Excellence in Tech & Innovation",
  "<strong class='font-bold text-yellow-300'>20+</strong> unique events with attractive prizes.",
  "Above <strong class='font-bold text-yellow-300'>₹2,00,000</strong> worth prizes & gifts.",
  "<strong class='font-bold text-yellow-300'>07</strong>, A Week-long of Workshops & Pre-events",
  "<strong class='font-bold text-yellow-300'>05</strong> Days of technological grandeur.",
  "<strong class='font-bold text-yellow-300'>15+</strong> partner colleges involved.",
];

const AboutSection = forwardRef<HTMLElement, { id: string }>(({ id }, ref) => {
  const [isDesktop, setIsDesktop] = useState(false);
  const [showList, setShowList] = useState(false);

  // --- Typewriter Animations ---
  const { displayedText: typedHeading, isDone: headingDone } = useTypewriter(
    headingText,
    50
  );
  const { displayedText: typedBody, isDone: bodyDone } = useTypewriter(
    bodyParagraph,
    25,
    headingDone // Start body typing after heading is done
  );

  // --- List Fade-in ---
  useEffect(() => {
    if (bodyDone) {
      // Show list after a short delay
      const timer = setTimeout(() => setShowList(true), 300);
      return () => clearTimeout(timer);
    }
  }, [bodyDone]);

  // --- Screen Size Check ---
  useEffect(() => {
    const checkScreenSize = () => setIsDesktop(window.innerWidth > 1024);
    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  // --- Blinking Cursor Logic ---
  // The cursor "moves" from heading to body
  const showHeadingCursor = !headingDone;
  const showBodyCursor = headingDone && !bodyDone;

  return (
    <section
      ref={ref}
      id={id}
      // Removed 'text-center' to allow for better 'text-left' alignment inside
      className="relative flex h-screen min-h-[700px] w-screen flex-shrink-0 flex-col items-center justify-center gap-4 overflow-hidden font-[sharemono] text-white lg:flex-row lg:px-4 lg:py-20"
    >
      {/* <BGPattern className="bg-background" variant="grid" mask="none" /> */}

      {/* ADD YOUR LOGO HERE. 
        I've used a placeholder. Replace 'logo-placeholder.png' with the path to your JGEC logo.
      */}
      <Image
        src="/logo/college-logo.png" // <-- REPLACE THIS
        alt="JGEC Logo"
		width={96}
		height={96}
        className="absolute top-16 right-16 w-24 h-24 hidden lg:block opacity-80"
      />

      <div className="flex w-full max-w-6xl items-center justify-center py-16 lg:px-0">
        {isDesktop && (
          <Cubes rippleColor="#05fd42" borderStyle="1px dashed #0f0" />
        )}

        {/* Container is now consistently left-aligned ('text-left') 
          but centered as a block ('items-center').
        */}
        <div className="container mx-auto flex flex-col justify-center px-4 text-left">
          <h2
            className="mb-6 text-3xl font-bold tracking-widest uppercase md:text-5xl"
            style={{ textShadow: "0 0 8px #F4EE65, 0 0 12px #F4EE65" }}
          >
            <span>{typedHeading}</span>
            <span
              className={`blinking-cursor ml-2 inline-block h-9 w-4 bg-yellow-300 align-middle ${
                showHeadingCursor ? "opacity-100" : "opacity-0"
              }`}
            ></span>
          </h2>

          <div
            // Body text is now a more readable "Matrix green"
            className="max-w-3xl text-lg leading-relaxed text-green-400/90"
          >
            <p>
              <span>{typedBody}</span>
              <span
                className={`blinking-cursor ml-1 inline-block h-6 w-3 bg-green-400 align-middle ${
                  showBodyCursor ? "opacity-100" : "opacity-0"
                }`}
              ></span>
            </p>

            {/* This is now a semantic <ul> list.
              It fades in after the body text is done typing.
            */}
            <ul
              className={`mt-6 space-y-2 list-none transition-opacity duration-1000 ${
                showList ? "opacity-100" : "opacity-0"
              }`}
            >
              {listItems.map((item, index) => (
                <li
                  key={index}
                  className="relative pl-6 
                             before:content-['>'] before:absolute before:left-0 before:top-0 
                             before:font-bold before:text-yellow-300 strong:font-bold strong:text-yellow-300"
                  // We use dangerouslySetInnerHTML to render the <strong> tags
                  dangerouslySetInnerHTML={{ __html: item }}
                />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
});

AboutSection.displayName = "AboutSection";

export default AboutSection;