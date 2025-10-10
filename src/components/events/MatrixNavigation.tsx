import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export const MatrixNavigation = () => (
	<nav className="mb-8 flex items-center justify-between">
		<Link
			href="/events"
			className="group hover:glow flex items-center rounded-lg border border-green-400/30 bg-black/50 px-4 py-3 text-green-400 backdrop-blur-sm transition-all duration-300 hover:border-green-300/50 hover:text-green-300"
		>
			<ArrowLeft size={18} className="mr-3 transition-transform group-hover:-translate-x-1" />
			<span className="font-mono text-sm">RETURN_TO_MATRIX</span>
		</Link>

		<div className="flex items-center space-x-2 text-xs text-green-400/60">
			<div className="h-2 w-2 animate-pulse rounded-full bg-green-500"></div>
			<span>SYSTEM_ONLINE</span>
		</div>
	</nav>
);
