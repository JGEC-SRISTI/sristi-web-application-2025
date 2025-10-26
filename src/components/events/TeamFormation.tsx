import { Users, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { MatrixButton } from "./MatrixButton"; // Adjust import path as needed

interface TeamEventBannerProps {
	isPaid: boolean;
	teamCategory: string;
	className?: string;
}

export const TeamEventBanner: React.FC<TeamEventBannerProps> = ({
	isPaid,
	teamCategory,
	className = "",
}) => {
	const router = useRouter();

	if (!isPaid || teamCategory !== "team") {
		return null;
	}

	return (
		<div
			className={`rounded-lg border border-cyan-500/30 bg-cyan-500/5 p-6 backdrop-blur-sm ${className}`}
		>
			<div className="flex flex-col items-center gap-3 text-center">
				<Users className="h-8 w-8 text-cyan-400" />
				<h3 className="font-mono text-lg font-bold text-cyan-400">TEAM EVENT</h3>
				<p className="font-mono text-sm leading-relaxed text-cyan-300/80">
					This is a team event. Please register through your team page.
				</p>
				<div className="mt-2 flex flex-col gap-2 sm:flex-row sm:gap-3">
					<MatrixButton
						onClick={() => router.push("/teams")}
						icon={<Users size={16} />}
						label="VIEW_TEAMS"
						variant="secondary"
					/>
					<MatrixButton
						onClick={() => router.push("/teams/create")}
						icon={<Plus size={16} />}
						label="CREATE_TEAM"
						variant="secondary"
					/>
				</div>
			</div>
		</div>
	);
};
