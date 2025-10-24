"use client";

import { forwardRef, useState } from "react";
import Image from "next/image";
import { StickyScroll } from "../ui/sticky-scroll-reveal";
import { HeroVideoDialog } from "../ui/hero-video-dialog";
import { ToggleGroup, ToggleGroupItem } from "../ui/toggle-group";
import { FlipReveal, FlipRevealItem } from "../flip-reveal";

// The content you defined is used directly by StickyScroll
const content = [
	{
		title: "Sristi 2k24",
		description:
			"Work together in real time with your team, clients, and stakeholders. Collaborate on documents, share ideas, and make decisions quickly. With our platform, you can streamline your workflow and increase productivity.",
		content: (
			<div className="relative flex h-full w-full items-center justify-center bg-black">
				<HeroVideoDialog
					className="block dark:hidden"
					animationStyle="from-center"
					videoSrc="https://www.youtube.com/embed/TS3SBxpN_KQ?si=F9-PF-0_1qeB8qLF"
					thumbnailSrc="/thumbnails/sristi-2k25-thumb.jpg"
					thumbnailAlt="Hero Video"
				/>
				<HeroVideoDialog
					className="hidden dark:block"
					animationStyle="from-center"
					videoSrc="https://www.youtube.com/embed/TS3SBxpN_KQ?si=F9-PF-0_1qeB8qLF"
					thumbnailSrc="/thumbnails/sristi-2k25-thumb.jpg"
					thumbnailAlt="Hero Video"
				/>
			</div>
		),
	},
	{
		title: "Sristi 2k23",
		description:
			"See changes as they happen. With our platform, you can track every modification in real time. No more confusion about the latest version of your project. Say goodbye to the chaos of version control and embrace the simplicity of real-time updates.",
		content: (
			<div className="relative">
				<HeroVideoDialog
					className="block dark:hidden"
					animationStyle="from-center"
					videoSrc="https://www.youtube.com/embed/TS3SBxpN_KQ?si=F9-PF-0_1qeB8qLF"
					thumbnailSrc="https://startup-template-sage.vercel.app/hero-light.png"
					thumbnailAlt="Hero Video"
				/>
				<HeroVideoDialog
					className="hidden dark:block"
					animationStyle="from-center"
					videoSrc="https://www.youtube.com/embed/TS3SBxpN_KQ?si=F9-PF-0_1qeB8qLF"
					thumbnailSrc="https://startup-template-sage.vercel.app/hero-dark.png"
					thumbnailAlt="Hero Video"
				/>
			</div>
		),
	},
	{
		title: "Sristi 2k22",
		description:
			"Experience real-time updates and never stress about version control again. Our platform ensures that you're always working on the most recent version of your project, eliminating the need for constant manual updates. Stay in the loop, keep your team aligned, and maintain the flow of your work without any interruptions.",
		content: (
			<div className="relative">
				<HeroVideoDialog
					className="block dark:hidden"
					animationStyle="from-center"
					videoSrc="https://www.youtube.com/embed/tbsCrA6t12U?si=t7zYhVioLMl-ADMX"
					thumbnailSrc="/thumbnails/sristi-2k22-thumb.jpg"
					thumbnailAlt="Hero Video"
				/>
				<HeroVideoDialog
					className="hidden dark:block"
					animationStyle="from-center"
					videoSrc="https://www.youtube.com/embed/tbsCrA6t12U?si=t7zYhVioLMl-ADMX"
					thumbnailSrc="/thumbnails/sristi-2k22-thumb.jpg"
					thumbnailAlt="Hero Video"
				/>
			</div>
		),
	},
	{
		title: "Running out of content",
		description:
			"Experience real-time updates and never stress about version control again. Our platform ensures that you're always working on the most recent version of your project, eliminating the need for constant manual updates. Stay in the loop, keep your team aligned, and maintain the flow of your work without any interruptions.",
		content: (
			<div className="flex h-full w-full items-center justify-center bg-[linear-gradient(to_bottom_right,var(--cyan-500),var(--emerald-500))] text-white">
				Running out of content
			</div>
		),
	},
];

const GallerySection = forwardRef<HTMLElement, { id: string }>(({ id }, ref) => {
	const [key, setKey] = useState("all");
	return (
		<section
			ref={ref}
			id={id}
			className="bg-background relative flex w-full min-h-screen items-center justify-center border-t-2 border-green-600 py-10"
		>
			<div
				style={{ clipPath: "polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%)" }}
				className="absolute -top-16 z-10 h-16 w-1/2 bg-green-600"
			></div>
			<div
				style={{ clipPath: "polygon(21% 1%, 79% 1%, 99% 100%, 1% 100%)" }}
				className="absolute -top-15 z-10 h-16 w-1/2 bg-background"
			></div>
			{/* <StickyScroll content={content} /> */}
			<div className="w-full max-w-6xl flex flex-col items-center gap-8">
				<ToggleGroup
					type="single"
					className="bg-green-500/5 rounded-md border-2 border-green-500 p-1"
					value={key}
					onValueChange={(e) => setKey(e)}
				>
					<ToggleGroupItem value="25" className="sm:px-4">
						2k25
					</ToggleGroupItem>
					<ToggleGroupItem value="23" className="sm:px-4">
						2k23
					</ToggleGroupItem>
					<ToggleGroupItem value="goggles" className="sm:px-4">
						Goggles
					</ToggleGroupItem>
					<ToggleGroupItem value="shoes" className="sm:px-4">
						Shoes
					</ToggleGroupItem>
				</ToggleGroup>
				<FlipReveal
					className="grid md:grid-cols-4 grid-cols-2 gap-3 sm:gap-4"
					keys={[key]}
					showClass="flex"
					hideClass="hidden"
				>
					<FlipRevealItem flipKey="shirt">
						<img
							src="https://images.unsplash.com/photo-1696086152504-4843b2106ab4?q=80&w=300"
							alt="Shirt"
							className="size-36 rounded-md sm:size-24 xl:size-52"
						/>
					</FlipRevealItem>
					<FlipRevealItem flipKey="goggles">
						<img
							src="https://images.unsplash.com/photo-1648688135643-2716ec8f4b24?q=80&w=300"
							alt="Goggles"
							className="size-36 rounded-sm border-[1px] border-green-500 sm:size-24 xl:size-52"
						/>
					</FlipRevealItem>
					<FlipRevealItem flipKey="shoes">
						<img
							src="https://images.unsplash.com/photo-1631984564919-1f6b2313a71c?q=80&w=300"
							alt="Shoes"
							className="size-36 rounded-md sm:size-24 xl:size-52"
						/>
					</FlipRevealItem>
					<FlipRevealItem flipKey="goggles">
						<img
							src="https://images.unsplash.com/photo-1632168844625-b22d7b1053c0?q=80&w=300"
							alt="Goggles"
							className="size-36 rounded-md sm:size-24 xl:size-52"
						/>
					</FlipRevealItem>
					<FlipRevealItem flipKey="shirt">
						<img
							src="https://images.unsplash.com/photo-1583656346517-4716a62e27b7?q=80&w=300"
							alt="Shirt"
							className="size-36 rounded-md sm:size-24 xl:size-52"
						/>
					</FlipRevealItem>
					<FlipRevealItem flipKey="shoes">
						<img
							src="https://images.unsplash.com/photo-1596480370804-cff0eed14888?q=80&w=300"
							alt="Shoes"
							className="size-36 rounded-md sm:size-24 xl:size-52"
						/>
					</FlipRevealItem>
					<FlipRevealItem flipKey="shirt">
						<img
							src="https://images.unsplash.com/photo-1740711152088-88a009e877bb?q=80&w=300"
							alt="Goggles"
							className="size-36 rounded-md sm:size-24 xl:size-52"
						/>
					</FlipRevealItem>{" "}
					<FlipRevealItem flipKey="shoes">
						<img
							src="https://images.unsplash.com/photo-1696086152508-1711cc7bcc9d?q=80&w=300"
							alt="Shoes"
							className="size-36 rounded-md sm:size-24 xl:size-52"
						/>
					</FlipRevealItem>
					<FlipRevealItem flipKey="goggles">
						<img
							src="https://images.unsplash.com/photo-1684790369514-f292d2dffc11?q=80&w=300"
							alt="Goggles"
							className="size-36 rounded-md sm:size-24 xl:size-52"
						/>
					</FlipRevealItem>
				</FlipReveal>
			</div>
		</section>
	);
});

GallerySection.displayName = "GallerySection";

export default GallerySection;

{
	/* <section ref={ref} id="gallery" className="bg-background relative w-full flex items-center justify-center py-20 px-5">
			<div className="flex items-stretch w-full max-w-6xl gap-5">
			    <div className="w-full py-[50vh]">
    				{content.map((item, index) => (
    					<ArchiveText key={item.title + index} content={[item]} />
    				))}
    			</div>
    			<div className="w-full sticky top-0 h-screen flex items-center justify-center">
    				<div className="aspect-square w-full bg-red-200"></div>
    			</div>
			</div>
		</section> */
}
