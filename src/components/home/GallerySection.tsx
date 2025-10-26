"use client";

import { forwardRef, useState } from "react";
import Image from "next/image";
import { StickyScroll } from "../ui/sticky-scroll-reveal";
import { HeroVideoDialog } from "../ui/hero-video-dialog";
import { ToggleGroup, ToggleGroupItem } from "../ui/toggle-group";
import { FlipReveal, FlipRevealItem } from "../flip-reveal";
import { cn } from "@/lib/utils";

// Paste the galleryImages array here
const galleryImages = [
	// 2023 - img1 to img8
	{ flipKey: "2023", src: "/gallery/2023/img1.jpg", alt: "img1", className: "size-36 rounded-md sm:size-24 xl:size-52" },
	{ flipKey: "2023", src: "/gallery/2023/img2.jpg", alt: "img2", className: "size-36 rounded-sm sm:size-24 xl:size-52" },
	{ flipKey: "2023", src: "/gallery/2023/img3.jpg", alt: "img3", className: "size-36 rounded-md sm:size-24 xl:size-52" },
	{ flipKey: "2023", src: "/gallery/2023/img4.jpg", alt: "img4", className: "size-36 rounded-md sm:size-24 xl:size-52" },
	{ flipKey: "2023", src: "/gallery/2023/img5.jpg", alt: "img5", className: "size-36 rounded-md sm:size-24 xl:size-52" },
	{ flipKey: "2023", src: "/gallery/2023/img6.jpg", alt: "img6", className: "size-36 rounded-md sm:size-24 xl:size-52" },
	
	// 2020 - img1 to img8
	{ flipKey: "2020", src: "/gallery/2020/img1.jpg", alt: "img1", className: "size-36 rounded-md sm:size-24 xl:size-52" },
	{ flipKey: "2020", src: "/gallery/2020/img2.jpg", alt: "img2", className: "size-36 rounded-md sm:size-24 xl:size-52" },
	{ flipKey: "2020", src: "/gallery/2020/img3.jpg", alt: "img3", className: "size-36 rounded-md sm:size-24 xl:size-52" },
	{ flipKey: "2020", src: "/gallery/2020/img4.jpg", alt: "img4", className: "size-36 rounded-md sm:size-24 xl:size-52" },
	{ flipKey: "2020", src: "/gallery/2020/img5.jpg", alt: "img5", className: "size-36 rounded-md sm:size-24 xl:size-52" },
	{ flipKey: "2020", src: "/gallery/2020/img6.jpg", alt: "img6", className: "size-36 rounded-md sm:size-24 xl:size-52" },
	{ flipKey: "2020", src: "/gallery/2020/img7.jpg", alt: "img7", className: "size-36 rounded-md sm:size-24 xl:size-52" },
	
	// 2019 - img1 to img8
	{ flipKey: "2019", src: "/gallery/2019/img1.jpg", alt: "img1", className: "size-36 rounded-md sm:size-24 xl:size-52" },
	{ flipKey: "2019", src: "/gallery/2019/img2.jpg", alt: "img2", className: "size-36 rounded-md sm:size-24 xl:size-52" },
	{ flipKey: "2019", src: "/gallery/2019/img3.jpg", alt: "img3", className: "size-36 rounded-md sm:size-24 xl:size-52" },
	{ flipKey: "2019", src: "/gallery/2019/img4.jpg", alt: "img4", className: "size-36 rounded-md sm:size-24 xl:size-52" },
	{ flipKey: "2019", src: "/gallery/2019/img5.jpg", alt: "img5", className: "size-36 rounded-md sm:size-24 xl:size-52" },
	{ flipKey: "2019", src: "/gallery/2019/img6.jpg", alt: "img6", className: "size-36 rounded-md sm:size-24 xl:size-52" },
	{ flipKey: "2019", src: "/gallery/2019/img7.jpg", alt: "img7", className: "size-36 rounded-md sm:size-24 xl:size-52" },
	{ flipKey: "2019", src: "/gallery/2019/img8.jpg", alt: "img8", className: "size-36 rounded-md sm:size-24 xl:size-52" },
];

const GallerySection = forwardRef<HTMLElement, { id: string }>(({ id }, ref) => {
	const [key, setKey] = useState("all");
	return (
		<section
			ref={ref}
			id={id}
			className="bg-background hidden relative md:flex min-h-screen w-full items-center justify-center border-t-2 border-green-600 py-10 z-10"
		>
			<div
				style={{ clipPath: "polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%)" }}
				className="absolute -top-16 z-10 h-16 w-1/2 bg-green-600"
			></div>
			<div
				style={{ clipPath: "polygon(21% 1%, 79% 1%, 99% 100%, 1% 100%)" }}
				className="bg-background flex items-center justify-center absolute -top-15 z-10 h-16 w-1/2"
			>
				<h1 className="md:text-3xl text-sm text-center uppercase font-[bbh]">Gallery</h1>
			</div>

			<div className="flex w-full max-w-6xl flex-col items-center gap-8">
				<ToggleGroup
					type="single"
					className="rounded-md border-2 border-green-500 bg-green-500/5 p-1"
					value={key}
					onValueChange={(e) => setKey(e)}
				>
					<ToggleGroupItem
						value="all"
						className="data-[state=on]:bg-green-500/20 sm:px-4"
					>
						All
					</ToggleGroupItem>
					<ToggleGroupItem value="2023" className="sm:px-4 data-[state=on]:bg-green-500/20">
						2k23
					</ToggleGroupItem>
					<ToggleGroupItem value="2020" className="data-[state=on]:bg-green-500/20 sm:px-4">
						2k20
					</ToggleGroupItem>
					<ToggleGroupItem value="2019" className="data-[state=on]:bg-green-500/20 sm:px-4">
						2k19
					</ToggleGroupItem>
				</ToggleGroup>
				<FlipReveal
					className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4"
					keys={[key]}
					showClass="flex"
					hideClass="hidden"
				>
					{/* Use .map() to render the images */}
					{galleryImages.map((image, index) => (
						<FlipRevealItem flipKey={image.flipKey} key={image.src + index}>
							<Image
								src={image.src}
								alt={image.alt}
								width={200}
								height={200}
								className={cn(
									image.className,
									"border-2 border-green-500 object-cover"
								)}
							/>
						</FlipRevealItem>
					))}
				</FlipReveal>
			</div>
		</section>
	);
});

GallerySection.displayName = "GallerySection";

export default GallerySection;
