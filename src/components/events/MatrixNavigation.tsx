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
		<nav className="mb-5 flex items-center justify-between sm:mb-8 [@media(min-width:375px)]:mb-6 [@media(min-width:425px)]:mb-7">
			<Link
				href={`${path}`}
				className="group hover:glow flex items-center rounded-lg border border-green-400/30 bg-black/50 px-2 py-1.5 text-green-400 backdrop-blur-sm transition-all duration-300 hover:border-green-300/50 hover:text-green-300 sm:px-4 sm:py-3 [@media(min-width:375px)]:px-2.5 [@media(min-width:375px)]:py-2 [@media(min-width:425px)]:px-3 [@media(min-width:425px)]:py-2.5"
			>
				<ArrowLeft
					size={16}
					className="transition-transform group-hover:-translate-x-1 sm:mr-3 sm:size-6 [@media(min-width:375px)]:size-[18px] [@media(min-width:425px)]:size-5"
				/>
				<span className="hidden font-mono text-xs sm:block sm:text-sm [@media(min-width:375px)]:text-xs [@media(min-width:425px)]:text-sm">
					RETURN_TO_MATRIX
				</span>
			</Link>

			<div className="flex items-center space-x-1 text-[9px] text-green-400/60 sm:space-x-2 sm:text-xs [@media(min-width:375px)]:space-x-1.5 [@media(min-width:375px)]:text-[10px] [@media(min-width:425px)]:space-x-2 [@media(min-width:425px)]:text-xs">
				<div className="h-1.5 w-1.5 animate-pulse rounded-full bg-green-500 sm:h-2 sm:w-2 [@media(min-width:375px)]:h-1.5 [@media(min-width:375px)]:w-1.5 [@media(min-width:425px)]:h-2 [@media(min-width:425px)]:w-2"></div>
				<span>SYSTEM_ONLINE</span>
			</div>
		</nav>
	);
};
