// src/constants/sections.ts
export type SectionId =
    | "hero"
    | "theme"
    | "gallery"
    | "about"
    | "events"
    | "testimonials"
    | "contact";

export const SECTIONS: { id: SectionId; title: string }[] = [
    { id: "hero", title: "Transmission" },
    { id: "theme", title: "Theme Reveal" },
    { id: "about", title: "About" },
    { id: "testimonials", title: "Testimonials" },
    { id: "events", title: "Events" },
    { id: "gallery", title: "Gallery" },
    // { id: "contact", title: "Get In Touch" }, // Uncomment if you add contact section
];
