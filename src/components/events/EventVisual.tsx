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
	<div className="group relative mx-auto w-full max-w-md">
		<div className="terminal-frame overflow-hidden rounded-xl bg-black/40 backdrop-blur-sm">
			{/* Loading State */}
			{!imageLoaded && (
				<div className="absolute inset-0 z-10 flex items-center justify-center bg-gradient-to-br from-green-900/20 to-black">
					<div className="text-center">
						<div className="mb-2 text-sm text-green-400/50 sm:text-base">
							INITIALIZING_FEED
						</div>
						<div className="animate-pulse text-xs text-green-400/30 sm:text-sm">
							DECRYPTING_IMAGE_DATA
						</div>
					</div>
				</div>
			)}

			{/* Image Container with Responsive Aspect Ratios */}
			<div className="relative aspect-[4/5] max-h-fit w-full sm:aspect-[4/5]">
				<Image
					src={image}
					alt={title}
					fill
					className={`object-cover transition-all duration-700 ${
						imageLoaded ? "scale-100 opacity-100" : "scale-105 opacity-0"
					}`}
					style={{
						objectPosition: "center center",
					}}
					sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 1200px"
					quality={90}
					onLoad={onImageLoad}
					priority={false}
				/>
			</div>
		</div>
	</div>
);
