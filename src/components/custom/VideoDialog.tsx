import { HeroVideoDialog } from "@/components/ui/hero-video-dialog";

function HeroVideoDialogDemo() {
	return (
		<div className="relative">
			<HeroVideoDialog
				className="block dark:hidden"
				animationStyle="from-center"
				videoSrc="https://www.youtube.com/embed/TS3SBxpN_KQ?si=F9-PF-0_1qeB8qLF"
				thumbnailSrc="https://wzuevbkilhnsvmfurcoj.supabase.co/storage/v1/object/public/others/other%20/Screenshot%202025-10-22%20124630.png"
				thumbnailAlt="Hero Video"
			/>
			<HeroVideoDialog
				className="hidden dark:block"
				animationStyle="from-center"
				videoSrc="https://www.youtube.com/embed/TS3SBxpN_KQ?si=F9-PF-0_1qeB8qLF"
				thumbnailSrc="https://wzuevbkilhnsvmfurcoj.supabase.co/storage/v1/object/public/others/other%20/Screenshot%202025-10-22%20124630.png"
				thumbnailAlt="Hero Video"
			/>
		</div>
	);
}

function HeroVideoDialogDemoTopInBottomOut() {
	return (
		<div className="relative">
			<HeroVideoDialog
				className="block dark:hidden"
				animationStyle="top-in-bottom-out"
				videoSrc="https://www.youtube.com/embed/qh3NGpYRG3I?si=4rb-zSdDkVK9qxxb"
				thumbnailSrc="https://wzuevbkilhnsvmfurcoj.supabase.co/storage/v1/object/public/others/other%20/Screenshot%202025-10-22%20124630.png"
				thumbnailAlt="Hero Video"
			/>
			<HeroVideoDialog
				className="hidden dark:block"
				animationStyle="top-in-bottom-out"
				videoSrc="https://www.youtube.com/embed/qh3NGpYRG3I?si=4rb-zSdDkVK9qxxb"
				thumbnailSrc="https://wzuevbkilhnsvmfurcoj.supabase.co/storage/v1/object/public/others/other%20/Screenshot%202025-10-22%20124630.png"
				thumbnailAlt="Hero Video"
			/>
		</div>
	);
}

export { HeroVideoDialogDemo, HeroVideoDialogDemoTopInBottomOut };
