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
	{
		flipKey: "2023",
		src: "/gallery/2023/img1.jpg",
		alt: "img1",
		className: "size-36 rounded-md sm:size-24 xl:size-52",
	},
	{
		flipKey: "2023",
		src: "/gallery/2023/img2.jpg",
		alt: "img2",
		className: "size-36 rounded-sm sm:size-24 xl:size-52",
	},
	{
		flipKey: "2023",
		src: "/gallery/2023/img3.jpg",
		alt: "img3",
		className: "size-36 rounded-md sm:size-24 xl:size-52",
	},
	{
		flipKey: "2023",
		src: "/gallery/2023/img4.jpg",
		alt: "img4",
		className: "size-36 rounded-md sm:size-24 xl:size-52",
	},
	{
		flipKey: "2023",
		src: "/gallery/2023/img5.jpg",
		alt: "img5",
		className: "size-36 rounded-md sm:size-24 xl:size-52",
	},
	{
		flipKey: "2023",
		src: "/gallery/2023/img6.jpg",
		alt: "img6",
		className: "size-36 rounded-md sm:size-24 xl:size-52",
	},

	// 2020 - img1 to img8
	{
		flipKey: "2020",
		src: "/gallery/2020/img1.jpg",
		alt: "img1",
		className: "size-36 rounded-md sm:size-24 xl:size-52",
	},
	{
		flipKey: "2020",
		src: "/gallery/2020/img2.jpg",
		alt: "img2",
		className: "size-36 rounded-md sm:size-24 xl:size-52",
	},
	{
		flipKey: "2020",
		src: "/gallery/2020/img3.jpg",
		alt: "img3",
		className: "size-36 rounded-md sm:size-24 xl:size-52",
	},
	{
		flipKey: "2020",
		src: "/gallery/2020/img4.jpg",
		alt: "img4",
		className: "size-36 rounded-md sm:size-24 xl:size-52",
	},
	{
		flipKey: "2020",
		src: "/gallery/2020/img5.jpg",
		alt: "img5",
		className: "size-36 rounded-md sm:size-24 xl:size-52",
	},
	{
		flipKey: "2020",
		src: "/gallery/2020/img6.jpg",
		alt: "img6",
		className: "size-36 rounded-md sm:size-24 xl:size-52",
	},
	{
		flipKey: "2020",
		src: "/gallery/2020/img7.jpg",
		alt: "img7",
		className: "size-36 rounded-md sm:size-24 xl:size-52",
	},

	// 2019 - img1 to img8
	{
		flipKey: "2019",
		src: "/gallery/2019/img1.jpg",
		alt: "img1",
		className: "size-36 rounded-md sm:size-24 xl:size-52",
	},
	{
		flipKey: "2019",
		src: "/gallery/2019/img2.jpg",
		alt: "img2",
		className: "size-36 rounded-md sm:size-24 xl:size-52",
	},
	{
		flipKey: "2019",
		src: "/gallery/2019/img3.jpg",
		alt: "img3",
		className: "size-36 rounded-md sm:size-24 xl:size-52",
	},
	{
		flipKey: "2019",
		src: "/gallery/2019/img4.jpg",
		alt: "img4",
		className: "size-36 rounded-md sm:size-24 xl:size-52",
	},
	{
		flipKey: "2019",
		src: "/gallery/2019/img5.jpg",
		alt: "img5",
		className: "size-36 rounded-md sm:size-24 xl:size-52",
	},
	{
		flipKey: "2019",
		src: "/gallery/2019/img6.jpg",
		alt: "img6",
		className: "size-36 rounded-md sm:size-24 xl:size-52",
	},
	{
		flipKey: "2019",
		src: "/gallery/2019/img7.jpg",
		alt: "img7",
		className: "size-36 rounded-md sm:size-24 xl:size-52",
	},
	{
		flipKey: "2019",
		src: "/gallery/2019/img8.jpg",
		alt: "img8",
		className: "size-36 rounded-md sm:size-24 xl:size-52",
	},
];

const GallerySection = forwardRef<HTMLElement, { id: string }>(({ id }, ref) => {
	const [key, setKey] = useState("2023");
	return (
		<section
			ref={ref}
			id={id}
			className="bg-background relative z-10 hidden min-h-screen w-full items-center justify-center border-t-2 border-green-600 py-16 md:flex md:py-20"
		>
			<div
				style={{ clipPath: "polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%)" }}
				className="absolute -top-16 z-10 h-16 w-1/2 bg-green-600"
			></div>
			<div
				style={{ clipPath: "polygon(21% 1%, 79% 1%, 99% 100%, 1% 100%)" }}
				className="bg-background absolute -top-15 z-10 flex h-16 w-1/2 items-center justify-center"
			>
				<h1 className="text-center font-[bbh] text-sm uppercase md:text-3xl">Gallery</h1>
			</div>

			<div className="flex w-full max-w-7xl flex-col items-center gap-10 px-4">
				<ToggleGroup
					type="single"
					className="rounded-md border-2 border-green-500 bg-green-500/5 p-1 backdrop-blur-sm"
					value={key}
					onValueChange={(e) => setKey(e)}
				>
					<ToggleGroupItem
						value="2023"
						className="px-6 py-2 transition-all duration-300 data-[state=on]:bg-green-500/20 data-[state=on]:text-green-400"
					>
						2k23
					</ToggleGroupItem>
					<ToggleGroupItem
						value="2020"
						className="px-6 py-2 transition-all duration-300 data-[state=on]:bg-green-500/20 data-[state=on]:text-green-400"
					>
						2k20
					</ToggleGroupItem>
					<ToggleGroupItem
						value="2019"
						className="px-6 py-2 transition-all duration-300 data-[state=on]:bg-green-500/20 data-[state=on]:text-green-400"
					>
						2k19
					</ToggleGroupItem>
				</ToggleGroup>
				<FlipReveal
					className="grid w-full grid-cols-2 place-items-center gap-4 sm:grid-cols-3 md:gap-6 lg:grid-cols-4 xl:gap-8"
					keys={[key]}
					showClass="flex"
					hideClass="hidden"
				>
					{/* Use .map() to render the images */}
					{galleryImages.map((image, index) => (
						<FlipRevealItem flipKey={image.flipKey} key={image.src + index}>
							<div
								className="group animate-in fade-in slide-in-from-bottom-4 relative overflow-hidden rounded-lg transition-transform duration-300 hover:scale-105"
								style={{
									animationDelay: `${index * 100}ms`,
									animationDuration: "600ms",
									animationFillMode: "backwards",
								}}
							>
								<Image
									src={image.src}
									alt={image.alt}
									width={300}
									height={300}
									className="h-40 w-40 rounded-lg border-2 border-green-500 object-cover shadow-lg transition-all duration-300 group-hover:border-green-400 group-hover:shadow-[0_0_20px_rgba(0,255,65,0.4)] sm:h-48 sm:w-48 lg:h-56 lg:w-56 xl:h-64 xl:w-64"
								/>
								{/* Hover overlay */}
								<div className="absolute inset-0 rounded-lg bg-green-500/0 transition-all duration-300 group-hover:bg-green-500/10"></div>
							</div>
						</FlipRevealItem>
					))}
				</FlipReveal>
			</div>
		</section>
	);
});

GallerySection.displayName = "GallerySection";

export default GallerySection;
