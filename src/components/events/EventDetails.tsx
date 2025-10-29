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
	<div className="space-y-3 sm:space-y-6 [@media(min-width:375px)]:space-y-4 [@media(min-width:425px)]:space-y-5">
		<div>
			<h3 className="mb-2 border-b border-green-400/20 pb-1.5 text-sm font-bold text-green-300 sm:mb-3 sm:text-lg [@media(min-width:375px)]:mb-2.5 [@media(min-width:375px)]:pb-2 [@media(min-width:375px)]:text-base [@media(min-width:425px)]:mb-3 [@media(min-width:425px)]:pb-2 [@media(min-width:425px)]:text-lg">
				{`// MISSION_BRIEFING`}
			</h3>
			<p className="terminal-text text-[11px] leading-relaxed tracking-wide wrap-anywhere text-green-400/90 sm:text-sm [@media(min-width:375px)]:text-xs [@media(min-width:425px)]:text-sm">
				{description}
			</p>
		</div>

		<div className="rounded-lg border border-green-400/30 bg-green-400/5 p-2.5 sm:p-4 [@media(min-width:375px)]:p-3 [@media(min-width:425px)]:p-3.5">
			<div className="mb-2 flex items-center sm:mb-3 [@media(min-width:375px)]:mb-2.5 [@media(min-width:425px)]:mb-3">
				<User
					size={14}
					className="mr-2 text-green-400 sm:mr-3 sm:size-4 [@media(min-width:375px)]:mr-2.5 [@media(min-width:375px)]:size-[15px] [@media(min-width:425px)]:mr-3 [@media(min-width:425px)]:size-4"
				/>
				<span className="text-[11px] font-bold text-green-300 sm:text-sm [@media(min-width:375px)]:text-xs [@media(min-width:425px)]:text-sm">{`THE_ARCHITECT`}</span>
			</div>
			<div className="space-y-1 pl-5 sm:pl-8 [@media(min-width:375px)]:pl-6 [@media(min-width:425px)]:pl-7">
				<p className="truncate text-[11px] font-bold text-green-300 sm:text-sm [@media(min-width:375px)]:text-xs [@media(min-width:425px)]:text-sm">
					{lead}
				</p>
				<p className="font-mono text-[9px] break-all text-green-400/80 sm:text-xs [@media(min-width:375px)]:text-[10px] [@media(min-width:425px)]:text-xs">
					Phone : {contact}
				</p>
				{email && (
					<p className="font-mono text-[9px] break-all text-green-400/80 sm:text-xs [@media(min-width:375px)]:text-[10px] [@media(min-width:425px)]:text-xs">
						Email : {email}
					</p>
				)}
			</div>
		</div>
	</div>
);
