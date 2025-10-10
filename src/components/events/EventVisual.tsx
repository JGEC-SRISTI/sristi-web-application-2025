import { Eye } from "lucide-react";
import Image from "next/image";
import { Lens } from "../ui/lens";

export const EventVisual = ({
	image,
	title,
	onImageLoad,
	imageLoaded,
}: {
	image: string;
	title: string;
	onImageLoad: () => void;
	imageLoaded: boolean;
}) => (
	<div className="group relative">
		<div className="terminal-frame overflow-hidden rounded-xl bg-black/40 backdrop-blur-sm">
			{/* Loading State */}
			{!imageLoaded && (
				<div className="absolute inset-0 z-10 flex items-center justify-center bg-gradient-to-br from-green-900/20 to-black">
					<div className="text-center">
						<div className="mb-2 text-sm text-green-400/50">INITIALIZING_FEED</div>
						<div className="animate-pulse text-xs text-green-400/30">
							DECRYPTING_IMAGE_DATA
						</div>
					</div>
				</div>
			)}

			{/* Image */}
			<div className="relative aspect-video">
				<Image
					src={image}
					alt={title}
					fill
					className={`object-cover transition-all duration-700 ${
						imageLoaded ? "scale-100 opacity-100" : "scale-105 opacity-0"
					}`}
					onLoad={onImageLoad}
				/>

				{/* Scan Effect */}
				<div className="scan-effect pointer-events-none absolute inset-0 bg-linear-to-b from-transparent via-green-400/5 to-transparent opacity-30"></div>
			</div>
		</div>
	</div>
);
