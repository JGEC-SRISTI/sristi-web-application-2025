// src/components/VerticalNav.tsx
import { SectionId, SECTIONS } from '@/app/page';
import React from 'react'; // Adjust path as needed

interface VerticalNavProps {
  activeSection: SectionId;
  onNavClick: (sectionId: SectionId) => void;
}

const VerticalNav: React.FC<VerticalNavProps> = ({ activeSection, onNavClick }) => {
  return (
    <nav className="fixed right-0 top-[10%] h-screen w-60 pt-24 z-5 font-[sourcecode]">
      <div className="flex flex-col space-y-2 p-4 items-end">
        {SECTIONS.map(({ id, title }) => (
          <a
            key={id}
            href={`#${id}`}
            onClick={(e) => {
              e.preventDefault();
              onNavClick(id);
            }}
            // Use data attribute for active state styling
            data-active={activeSection === id}
            className="px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-primary border-lime-400 data-[active=true]:border-b-2 data-[active=true]:text-lime-400"
          >
            {title}
          </a>
        ))}
      </div>
    </nav>
  );
};

export default VerticalNav;