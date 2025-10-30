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
		<div className="terminal-frame xs:rounded-xl overflow-hidden rounded-lg bg-black/40 backdrop-blur-sm">
			{/* Loading State */}
			{!imageLoaded && (
				<div className="absolute inset-0 z-10 flex items-center justify-center bg-gradient-to-br from-green-900/20 to-black">
					<div className="px-2 text-center">
						<div className="xs:mb-2 xs:text-sm mb-1.5 text-xs text-green-400/50">
							INITIALIZING_FEED
						</div>
						<div className="xs:text-xs animate-pulse text-[10px] text-green-400/30">
							DECRYPTING_IMAGE_DATA
						</div>
					</div>
				</div>
			)}

			{/* Image Container with Responsive Aspect Ratios */}
			<div className="relative aspect-[4/5] max-h-fit w-full sm:aspect-[4/5]">
				<Image
					src={image}
					alt={title || "Event Image"}
					fill
					priority
					className={`object-cover transition-all duration-700 ${
						imageLoaded ? "scale-100 opacity-100" : "scale-105 opacity-0"
					}`}
					style={{
						objectPosition: "center center",
					}}
					sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 1200px"
					onLoad={onImageLoad}
					quality={85}
				/>
			</div>
		</div>
	</div>
);
