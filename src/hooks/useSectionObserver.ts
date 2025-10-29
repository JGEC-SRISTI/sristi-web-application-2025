"use client";

import { useState, useEffect, RefObject } from "react";
// import { SectionId } from "@/app/page"; // Assuming SectionId is exported
import { SectionId } from "@/constants/sections";

export function useSectionObserver(
    sectionRefs: Record<SectionId, RefObject<HTMLElement | null>>
) {
    const [activeSection, setActiveSection] = useState<SectionId>("hero");

    useEffect(() => {
        const observerOptions: IntersectionObserverInit = {
            root: null,
            // THIS IS THE FIX:
            // We shrink the "root" (viewport) so that the intersection
            // "line" is exactly at the 50% vertical mark of the screen.
            // A top margin of -50% pulls the top edge down to the center.
            // A bottom margin of -50% pulls the bottom edge up to the center.
            // The result is a 0px-high "line" to check against.
            rootMargin: "-50% 0px -50% 0px",

            // We set the threshold to 0. This will fire the callback
            // as soon as *any* part of the section crosses that center line.
            threshold: 0,
        };

        const observerCallback: IntersectionObserverCallback = (entries) => {
            entries.forEach((entry) => {
                // When the section intersects with our center-line...
                if (entry.isIntersecting) {
                    // We set it as the active section.
                    setActiveSection(entry.target.id as SectionId);
                }
            });
        };

        const observer = new IntersectionObserver(observerCallback, observerOptions);

        Object.values(sectionRefs).forEach((ref) => {
            if (ref.current) {
                observer.observe(ref.current);
            }
        });

        return () => {
            Object.values(sectionRefs).forEach((ref) => {
                // eslint-disable-next-line react-hooks/exhaustive-deps
                if (ref.current) {
                    // eslint-disable-next-line react-hooks/exhaustive-deps
                    observer.unobserve(ref.current);
                }
            });
        };
    }, [sectionRefs]); // Rerun if refs change

    return activeSection;
}
