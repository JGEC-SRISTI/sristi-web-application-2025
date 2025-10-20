import { User } from "lucide-react";

export const EventDetails = ({
	description,
	lead,
	contact,
	email,
}: {
	description: string;
	lead: string;
	contact: string;
	email?: string | null;
}) => (
	<div className="space-y-6">
		<div>
			<h3 className="mb-3 border-b border-green-400/20 pb-2 text-lg font-bold text-green-300">
				{`// MISSION_BRIEFING`}
			</h3>
			<p className="terminal-text text-sm leading-relaxed tracking-wide break-words wrap-anywhere text-green-400/90">
				{description}
			</p>
		</div>

		<div className="rounded-lg border border-green-400/30 bg-green-400/5 p-4">
			<div className="mb-3 flex items-center">
				<User size={18} className="mr-3 text-green-400" />
				<span className="text-sm font-bold text-green-300">{`THE_ARCHITECT`}</span>
			</div>
			<div className="space-y-1 pl-8">
				<p className="text-sm font-bold text-green-300">{lead}</p>
				<p className="font-mono text-xs text-green-400/80">Phone : {contact}</p>
				{email && <p className="font-mono text-xs text-green-400/80">Email : {email}</p>}
			</div>
		</div>
	</div>
);
