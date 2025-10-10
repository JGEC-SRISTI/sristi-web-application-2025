// components/ui/valorant-button.tsx

import * as React from "react";
import { cn } from "@/lib/utils";

// This is the URL-encoded SVG.
// The original fill color #FF4655 has been replaced with #ef4444 (Tailwind's red-500).
const svgBg =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 531.28 200'%3E%3Cdefs%3E%3Cstyle%3E .shape %7B fill: %23ef4444;%7D %3C/style%3E%3C/defs%3E%3Cg id='Layer_2' data-name='Layer 2'%3E%3Cg id='Layer_1-2' data-name='Layer 1'%3E%3Cpolygon class='shape' points='415.81 200 0 200 115.47 0 531.28 0 415.81 200' /%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")";

export interface MtxButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

const MtxButton = React.forwardRef<
  HTMLButtonElement,
  MtxButtonProps
>(({ className, children, ...props }, ref) => {
  return (
    // Outer container for the decorative borders
    <div
      className={cn(
        "relative w-fit h-fit",
        // The two pseudo-elements below create the outer border effect
        "before:content-[''] before:absolute before:w-[calc(100%+0.5em)] before:h-1/2 before:left-[-0.3em] before:top-[-0.3em] before:border before:border-solid before:border-slate-900 before:border-b-0",
        "after:content-[''] after:absolute after:w-[calc(100%+0.5em)] after:h-1/2 after:left-[-0.3em] after:bottom-[-0.3em] after:border after:border-solid after:border-slate-900 after:border-t-0"
      )}
    >
      <button
        className={cn(
          // --- Base Button Styles ---
          "relative z-10 font-['Ropa_Sans',_sans-serif] text-white cursor-pointer text-[13px] font-bold tracking-[0.05rem] border border-solid border-slate-900 p-[0.8rem_2.1rem]",

          // --- Background Setup ---
          "bg-green-900 bg-no-repeat",
          // Here we inject the updated SVG background
          `bg-[${svgBg}]`,
          "bg-[length:200%_100%] bg-[position:200%_center]",
          
          // --- Transitions ---
          "transition-[background-position,border,color] duration-300 ease-in-out",

          // --- Hover State ---
          "hover:border-red-500 hover:bg-[position:40%_center]",
          
          // --- Corner Dots (Before & After Pseudo-elements) ---
          "before:content-[''] before:absolute before:bg-slate-900 before:w-[0.2rem] before:h-[0.2rem] before:top-[-1px] before:left-[-1px] before:transition-colors before:duration-150 before:ease-in-out",
          "after:content-[''] after:absolute after:bg-red-500 after:w-[0.3rem] after:h-[0.3rem] after:bottom-[-1px] after:right-[-1px] after:transition-colors after:duration-150 after:ease-in-out",
          
          // --- Corner Dots Hover State ---
          "hover:before:bg-white hover:after:bg-white",
          
          // Allow for external class names
          className
        )}
        ref={ref}
        {...props}
      >
        {children}
      </button>
    </div>
  );
});

MtxButton.displayName = "MtxButton";

export { MtxButton };