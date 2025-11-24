"use client";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";
import { Copy } from "lucide-react";
import Image from "next/image";

export default function SponsorsPage() {
	return (
		<div className="min-h-screen w-full bg-black p-6 font-mono text-lime-300">
			<section className="mx-auto max-w-6xl">
				<h1 className="mb-10 pt-30 text-center font-[bbh] text-4xl font-bold text-lime-300">
					Sponsors
				</h1>
				{/* <div className="mb-12 flex w-full justify-center gap-6 items-center">
					<h2 className="mb-4 text-3xl font-bold text-lime-400 font-[bbh]">Title Sponsor</h2>
					<div className="rounded-xl border border-lime-500/30 bg-black/20 p-6 transition-all hover:scale-105">
						<img
							src={`/sponsors/star_cement.png`}
							alt="Star Cement"
							className="h-40 w-40 object-contain"
						/>
					</div>
				</div> */}
				<div className="flex flex-wrap justify-center gap-6">
					{[
						"star_cement.png",
						"anjali_entri.png",
						"belmaxx.png",
						"Bin_mantra.png",
						"black_board.png",
						"brand_school.png",
						"chess.png",
						"codechief.png",
						"post_office.png",
						"sbi.png",
						"stpi.png",
						"trimph.png",
						"xyz.png",
						"zenverse.png",
					].map((i) => (
						<div
							key={i}
							className="flex flex-col items-center rounded-2xl border border-lime-500/30 bg-black/20 p-6 transition-all hover:scale-105 hover:border-lime-400"
						>
							<Image
								width={300}
								height={300}
								src={`/sponsors/${i}`}
								alt={i}
								className="mb-4 h-32 w-32 rounded-xl object-contain"
							/>
						</div>
					))}
				</div>

				{/* Become a Sponsor Section */}
				<div className="mt-20 text-center text-lime-300">
					<h2 className="mb-2 text-3xl font-bold tracking-wide text-lime-400">
						Become a Sponsor
					</h2>

					<p className="mx-auto mb-8 max-w-xl text-primary/60">
						Join hands with us to power an unforgettable tech experience.
					</p>

					<Dialog>
						<DialogTrigger asChild>
							<button className="rounded-xl bg-lime-400 px-8 py-3 font-semibold text-black shadow-[0_0_15px_rgba(0,255,0,0.4)] transition-all hover:scale-105 hover:shadow-[0_0_25px_rgba(0,255,0,0.7)]">
								Contact Us
							</button>
						</DialogTrigger>

						<DialogContent className="border border-lime-500 bg-black/95 text-lime-300">
							<DialogHeader>
								<DialogTitle className="text-2xl font-bold tracking-wide text-lime-400 font-[sourcecode]">
									Contact Details
								</DialogTitle>
							</DialogHeader>

							<div className="mt-6 flex flex-col gap-4">
								{[
									{ name: "Sourasish Ghatak", phone: "+91 8420102512" },
									{ name: "Ankit Ghosh", phone: "+91 8100466692" },
								].map((c) => (
									<div
										key={c.phone}
										className="rounded-lg border border-lime-500/40 bg-black/50 p-4 transition-all hover:border-lime-400"
									>
										<div className="flex items-center justify-between">
											<div className="text-left font-[sourcecode]">
												<p className="text-lg font-semibold text-lime-400">
													{c.name}
												</p>
												<p className="text-lime-300/80">{c.phone}</p>
											</div>

											<button
												onClick={() =>
													navigator.clipboard.writeText(c.phone)
												}
												className="flex items-center gap-2 border border-lime-300 px-3 py-1.5 font-semibold transition-all hover:scale-105 hover:bg-lime-300 hover:text-black"
											>
												<Copy size={16} />
												Copy
											</button>
										</div>
									</div>
								))}
							</div>
						</DialogContent>
					</Dialog>
				</div>
			</section>
		</div>
	);
}