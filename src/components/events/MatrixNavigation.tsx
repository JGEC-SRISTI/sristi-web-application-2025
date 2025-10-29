import { env } from "@/constatnts/env";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export const MatrixNavigation = () => {
	const [path, setPath] = useState("");
	const pathname = usePathname();
	// console.log(pathname);
	// console.log(pathname.includes("/my-events"));
	useEffect(() => {
		if (pathname.includes("my-events")) {
			setPath("/my-events");
		} else if (pathname.includes("events")) {
			setPath("/events");
		}
	}, [pathname]);
	env.ENV_STATE === "dev" && console.log(path);
	return (
		<nav className="xs:mb-8 mb-6 flex items-center justify-between">
			<Link
				href={`${path}`}
				className="group hover:glow xs:px-3 xs:py-2.5 flex items-center rounded-lg border border-green-400/30 bg-black/50 px-2 py-2 text-green-400 backdrop-blur-sm transition-all duration-300 hover:border-green-300/50 hover:text-green-300 sm:px-4 sm:py-3"
			>
				<ArrowLeft
					size={18}
					className="xs:size-5 size-4 transition-transform group-hover:-translate-x-1 sm:mr-3 sm:size-6"
				/>
				<span className="xs:text-sm hidden font-mono text-xs sm:block">
					RETURN_TO_MATRIX
				</span>
			</Link>

			<div className="xs:space-x-2 xs:text-xs flex items-center space-x-1.5 text-[10px] text-green-400/60">
				<div className="xs:h-2 xs:w-2 h-1.5 w-1.5 animate-pulse rounded-full bg-green-500"></div>
				<span>SYSTEM_ONLINE</span>
			</div>
		</nav>
	);
};
