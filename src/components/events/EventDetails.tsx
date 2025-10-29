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
	<div className="xs:space-y-6 space-y-4">
		<div>
			<h3 className="xs:mb-3 xs:text-lg mb-2 border-b border-green-400/20 pb-2 text-base font-bold text-green-300">
				{`// MISSION_BRIEFING`}
			</h3>
			<p className="terminal-text xs:text-sm text-xs leading-relaxed tracking-wide wrap-anywhere text-green-400/90">
				{description}
			</p>
		</div>

		<div className="xs:p-4 rounded-lg border border-green-400/30 bg-green-400/5 p-3">
			<div className="xs:mb-3 mb-2 flex items-center">
				<User size={16} className="xs:mr-3 mr-2 text-green-400" />
				<span className="xs:text-sm text-xs font-bold text-green-300">{`THE_ARCHITECT`}</span>
			</div>
			<div className="xs:pl-8 space-y-1 pl-6">
				<p className="xs:text-sm truncate text-xs font-bold text-green-300">{lead}</p>
				<p className="xs:text-xs font-mono text-[10px] break-all text-green-400/80">
					Phone : {contact}
				</p>
				{email && (
					<p className="xs:text-xs font-mono text-[10px] break-all text-green-400/80">
						Email : {email}
					</p>
				)}
			</div>
		</div>
	</div>
);
