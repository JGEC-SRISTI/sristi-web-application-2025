import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useSession } from "@/contexts/SessionContext";
import { Button } from "../ui/button";
import Link from "next/link";
import { Calendar, LogOut, User, Users } from "lucide-react";
import Image from "next/image";
import { env } from "@/constatnts/env";
import { useSafeUser } from "@/contexts/UserContext";
import Loading from "@/app/loading";

export function ProfileButton() {
	const { user, signOut } = useSession();
	const { user: safeUser, loading } = useSafeUser();
	const handleSignOut = async () => {
		try {
			await signOut();
		} catch (error) {
			env.ENV_STATE === "dev" && console.error("Error signing out:", error);
		}
	};
	if (loading) {
		return <Loading />;
	}
	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<Button
					variant="ghost"
					className="relative h-9 w-9 cursor-pointer rounded-full border-2 border-green-400 p-0 transition-all duration-300 hover:border-green-300 hover:shadow-lg hover:shadow-green-500/30"
				>
					<div className="relative h-9 w-9 overflow-hidden rounded-full border-2 border-green-400">
						<Image
							src={user?.user_metadata?.picture || "/default-avatar.png"}
							alt={user?.user_metadata?.name ?? "User"}
							width={36}
							height={36}
							className="relative z-10 h-full w-full object-cover"
						/>
						{/* Matrix-style digital rain effect overlay */}
						<div className="absolute inset-0 z-0 bg-gradient-to-b from-green-500/20 to-black/40 opacity-70" />
						<div className="absolute inset-0 z-0 bg-[linear-gradient(90deg,transparent_50%,rgba(0,255,0,0.1)_50%)] bg-[length:4px_4px] opacity-30" />
					</div>
					{/* Pulsing glow effect */}
					<div className="absolute inset-0 animate-pulse rounded-full bg-green-400/20" />
				</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent
				className="w-56 border-2 border-green-400 bg-black shadow-2xl shadow-green-500/20 backdrop-blur-sm"
				align="end"
				forceMount
			>
				{/* Matrix digital rain background effect */}
				<div className="absolute inset-0 overflow-hidden rounded-md bg-black">
					<div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_50%,rgba(0,255,0,0.03)_50%)] bg-[length:3px_3px]" />
					{/* Animated falling characters */}
					<div className="absolute top-0 left-0 h-full w-full opacity-10">
						{[...Array(20)].map((_, i) => (
							<div
								key={i}
								className="animate-matrix-fall absolute font-mono text-xs text-green-400"
								style={{
									left: `${Math.random() * 100}%`,
									animationDelay: `${Math.random() * 5}s`,
									animationDuration: `${1 + Math.random() * 2}s`,
								}}
							>
								{String.fromCharCode(0x30a0 + Math.random() * 96)}
							</div>
						))}
					</div>
				</div>

				<DropdownMenuLabel className="relative z-10 border-b border-green-400/30 bg-black/80 font-normal">
					<div className="flex flex-col space-y-1 p-2">
						<p className="font-mono text-sm leading-none font-medium text-green-300">
							{user?.user_metadata?.name ?? "USER_ANONYMOUS"}
						</p>
						<p className="font-mono text-xs leading-none tracking-wider text-green-500/80">
							{user?.email ?? "NO_IDENTITY"}
						</p>
					</div>
				</DropdownMenuLabel>

				<DropdownMenuSeparator className="relative z-10 bg-green-400/30" />

				<DropdownMenuItem
					asChild
					className="relative z-10 transition-colors duration-200 focus:bg-green-400/20 focus:text-green-300"
				>
					<Link href="/users/me" className="flex cursor-pointer items-center py-2">
						<User className="mr-2 h-4 w-4 text-green-400" />
						<span className="font-mono text-sm tracking-wide text-green-300">
							PROFILE
						</span>
					</Link>
				</DropdownMenuItem>

				<DropdownMenuItem
					asChild
					className="relative z-10 transition-colors duration-200 focus:bg-green-400/20 focus:text-green-300"
				>
					<Link href="/my-events" className="flex cursor-pointer items-center py-2">
						<Calendar className="mr-2 h-4 w-4 text-green-400" />
						<span className="font-mono text-sm tracking-wide text-green-300">
							MY_EVENTS
						</span>
					</Link>
				</DropdownMenuItem>

				{safeUser?.paid && (
					<DropdownMenuItem
						asChild
						className="relative z-10 transition-colors duration-200 focus:bg-green-400/20 focus:text-green-300"
					>
						<Link href="/my-teams" className="flex cursor-pointer items-center py-2">
							<Users className="mr-2 h-4 w-4 text-green-400" />
							<span className="font-mono text-sm tracking-wide text-green-300">
								MY_TEAMS
							</span>
						</Link>
					</DropdownMenuItem>
				)}

				<DropdownMenuSeparator className="relative z-10 bg-green-400/30" />

				<DropdownMenuItem
					onClick={handleSignOut}
					className="group relative z-10 cursor-pointer text-red-400 transition-colors duration-200 hover:text-red-300 focus:bg-red-400/20 focus:text-red-300"
				>
					<LogOut className="mr-2 h-4 w-4 text-red-400 group-hover:animate-pulse" />
					<span className="font-mono text-sm tracking-wide">LOG_OUT_SYSTEM</span>
					{/* Exit matrix effect */}
					<div className="absolute inset-0 bg-gradient-to-r from-transparent via-red-500/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
				</DropdownMenuItem>
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
