"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export default function NotFound() {
	const router = useRouter();

	return (
		<main className="flex h-full items-center justify-center p-6 backdrop-blur-sm">
			<div className="w-full max-w-4xl rounded-2xl border-2 border-[#00FF41] bg-[#0D0D0D]/80 p-6 font-mono shadow-[0_0_30px_rgba(0,255,65,0.25)] backdrop-blur-sm">
				<div className="grid grid-cols-1 items-center gap-6">
					<section className="space-y-4 text-center">
						<h1 className="text-5xl font-extrabold text-[#00FF41]">404</h1>
						<h2 className="text-2xl font-semibold text-gray-100">
							We couldn&apos;t find that page
						</h2>
						<p className="text-sm text-gray-400">
							Looks like the page you were trying to reach doesn&apos;t exist anymore
							or was moved. You can go back home or try browsing the site.
						</p>

						<div className="sm: mt-4 flex flex-col justify-center gap-3 sm:flex-row">
							<Button
								onClick={() => router.push("/")}
								className="group relative h-11 rounded-none border-[#00FF41] bg-transparent px-4 font-[sharemono] text-sm text-[#00FF41] transition-all duration-200 hover:scale-105 hover:bg-[#00FF41]/10 hover:text-white"
							>
								Go to Home
								<span className="absolute inset-0 -z-10 bg-[#00FF41]/20 opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-100"></span>
							</Button>

							<Link
								href="/"
								className="inline-flex items-center justify-center rounded-none border border-[#00FF41]/30 px-4 py-2.5 text-[#00FF41] transition-colors hover:bg-[#00FF41]/8"
							>
								Browse site
							</Link>
						</div>

						<p className="mt-4 text-xs text-gray-500">
							If you think this is an error, contact the organizers at
							<a
								href="mailto:support@sristi.tech"
								className="ml-1 inline-block text-[#00FF41] underline"
							>
								support@sristi.tech
							</a>
							.
						</p>
					</section>
				</div>
			</div>
		</main>
	);
}
