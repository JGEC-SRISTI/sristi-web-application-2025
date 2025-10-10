import { Events } from "@/types/EventTypes";
import { Bookmark, Calendar, Share2 } from "lucide-react";

const QuickActions = ({ eventData }: { eventData: Events }) => (
	<div className="fixed right-6 bottom-6 z-30">
		<div className="rounded-lg border border-green-400/50 bg-black/90 p-3 shadow-2xl backdrop-blur-sm">
			<div className="flex flex-col space-y-3">
				<button
					className="group flex items-center rounded-lg p-3 transition-all duration-300 hover:bg-green-400/10"
					title="Add to Calendar"
				>
					<Calendar
						size={18}
						className="text-green-400 transition-transform group-hover:scale-110"
					/>
				</button>
				<button
					className="group flex items-center rounded-lg p-3 transition-all duration-300 hover:bg-cyan-400/10"
					title="Share Event"
				>
					<Share2
						size={18}
						className="text-cyan-400 transition-transform group-hover:scale-110"
					/>
				</button>
				<button
					className="group flex items-center rounded-lg p-3 transition-all duration-300 hover:bg-yellow-400/10"
					title="Save Event"
				>
					<Bookmark
						size={18}
						className="text-yellow-400 transition-transform group-hover:scale-110"
					/>
				</button>
			</div>
		</div>
	</div>
);
