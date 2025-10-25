// components/glassball-3d.tsx
"use client";

import dynamic from "next/dynamic";
import Loader from "@/app/loading";
import React, { memo } from "react";
// createPortal is not used here, so it can be removed
// import { createPortal } from "react-dom"; 

const Spline = dynamic(() => import("@splinetool/react-spline"), {
    ssr: true,
    loading: Loader,
});

const Glassball3d = () => {
    // ❌ We remove the problematic useEffect.
    // We don't need to manually hunt for canvas elements.
    
    return (
        <Spline
            scene="https://prod.spline.design/aWaQTTjAXXO-7-oe/scene.splinecode"
            // onSplineMouseHover={(e) => console.log(e)}
            
            // ✅ This is the correct way to size the Spline component.
            // It will fill the parent div we styled in MatrixFooter.tsx
            className="w-full h-full"
        />
    );
};

export default memo(Glassball3d);