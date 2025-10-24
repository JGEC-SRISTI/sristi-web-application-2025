// src/components/common/VerticalNav.tsx
import { SectionId, SECTIONS } from "@/app/page"; // Adjust path as needed
import React from "react";

interface VerticalNavProps {
  activeSection: SectionId;
  onNavClick: (sectionId: SectionId) => void;
}

const VerticalNav: React.FC<VerticalNavProps> = ({
  activeSection,
  onNavClick,
}) => {
  return (
    <nav className="fixed top-[10%] right-0 z-50 h-screen w-60 pt-24 font-[sourcecode]">
      <div className="flex flex-col items-end space-y-2 p-4">
        {SECTIONS.map(({ id, title }) => {
          
          const isActive = activeSection === id;

          // --- Define styles and elements using if/else logic ---
          
          let linkClasses = "";
          let prefixSymbol = "";
          let bracketClasses = "";
          let suffixCursor = null; // This will be a React element

          if (isActive) {
            // --- ACTIVE STATE ---
            // 1. Link is bright, bold, and glowing
            linkClasses = "text-lime-400 font-bold bg-lime-900";
            // 2. Prefix is a selector arrow
            prefixSymbol = ">";
            // 3. Brackets are bright
            bracketClasses = "text-lime-100";
            // 4. Suffix is a blinking cursor
            suffixCursor = <span className="blinking-cursor text-lime-400">_</span>;

          } else {
            // --- INACTIVE STATE ---
            // 1. Link is dimmed, brightens on hover
            linkClasses = "text-muted-foreground hover:text-lime-400";
            // 2. Prefix is an empty space (for alignment)
            prefixSymbol = " "; 
            // 3. Brackets are dimmed, brighten on hover
            bracketClasses = "text-muted-foreground group-hover:text-lime-400";
            // 4. No cursor
            suffixCursor = null;
          }
          // --- End of if/else logic ---

          return (
            <a
              key={id}
              href={`#${id}`}
              onClick={(e) => {
                e.preventDefault();
                onNavClick(id);
              }}
              // We add 'group' so the inactive brackets can react to hover
              className={`group flex items-center px-3 py-2 text-sm font-medium transition-colors ${linkClasses}`}
            >
              {/* 1. Prefix Symbol */}
              {/* `w-4` ensures alignment whether '>' is present or not */}
              <span className="mr-2 inline-block w-4 text-right">
                {prefixSymbol}
              </span>

              {/* 2. Brackets & Title */}
              <span className={`transition-colors ${bracketClasses}`}>[</span>
              <span className="mx-1">{title}</span>
              <span className={`transition-colors ${bracketClasses}`}>]</span>

              {/* 3. Suffix Cursor (only renders if not null) */}
              {/* `w-3` reserves space to prevent layout shift */}
              <span className="ml-1 inline-block w-3">{suffixCursor}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
};

export default VerticalNav;