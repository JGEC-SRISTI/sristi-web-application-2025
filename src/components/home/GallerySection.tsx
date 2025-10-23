"use client";

import { forwardRef } from "react";
import Image from "next/image";
import { StickyScroll } from "../ui/sticky-scroll-reveal";
import { HeroVideoDialog } from "../ui/hero-video-dialog";

// The content you defined is used directly by StickyScroll
const content = [
	{
		title: "Sristi 2k24",
		description:
			"Work together in real time with your team, clients, and stakeholders. Collaborate on documents, share ideas, and make decisions quickly. With our platform, you can streamline your workflow and increase productivity.",
		content: (
			<div className="relative w-full h-full flex items-center justify-center bg-black">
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

const GallerySection = forwardRef<HTMLElement, {id: string}>(({id}, ref) => {
	return (
		<section ref={ref} id={id} className="bg-background relative w-full flex items-center justify-center border-t-2 border-green-600">
			<div style={{ clipPath: "polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%)" }} className="absolute w-1/2 h-16 bg-green-600 -top-16 z-10"></div>
			<div style={{ clipPath: "polygon(21% 1%, 79% 1%, 99% 100%, 1% 100%)" }} className="absolute w-1/2 h-16 bg-black -top-15 z-10"></div>
			<StickyScroll content={content} />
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
