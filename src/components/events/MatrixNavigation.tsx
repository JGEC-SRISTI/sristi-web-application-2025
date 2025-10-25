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
		<nav className="mb-8 flex items-center justify-between">
			<Link
				href={`${path}`}
				className="group hover:glow flex items-center rounded-lg border border-green-400/30 bg-black/50 px-2 py-1 text-green-400 backdrop-blur-sm transition-all duration-300 hover:border-green-300/50 hover:text-green-300 md:px-4 md:py-3"
			>
				<ArrowLeft
					size={18}
					className="size-6 transition-transform group-hover:-translate-x-1 md:mr-3"
				/>
				<span className="hidden font-mono text-sm md:block">RETURN_TO_MATRIX</span>
			</Link>

			<div className="flex items-center space-x-2 text-xs text-green-400/60">
				<div className="h-2 w-2 animate-pulse rounded-full bg-green-500"></div>
				<span>SYSTEM_ONLINE</span>
			</div>
		</nav>
	);
};
