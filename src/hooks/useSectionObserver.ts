"use client";

import { useState, useEffect, RefObject } from "react";
import { SectionId } from "@/app/page"; // Assuming SectionId is exported from your page

export function useSectionObserver(
    sectionRefs: Record<SectionId, RefObject<HTMLElement | null>>
) {
    const [activeSection, setActiveSection] = useState<SectionId>("hero");

    useEffect(() => {
        const observerOptions: IntersectionObserverInit = {
            root: null,
            rootMargin: "0px",
            threshold: 0.6, // Fire when 60% of the section is visible
        };

        const observerCallback: IntersectionObserverCallback = (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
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