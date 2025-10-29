export default function OrganizingTeamSkeleton() {
	return (
		<main className="mt-2 mb-2 px-6 py-16 md:mt-10 md:mb-10">
			<div className="mx-auto max-w-7xl text-center font-mono">
				{/* Title Skeleton */}
				<div className="bg-muted/50 mx-auto h-10 w-64 animate-pulse rounded-md sm:h-12 sm:w-96" />

				{/* Description Skeleton */}
				<div className="bg-muted/30 mx-auto mt-4 h-6 w-80 animate-pulse rounded-md sm:w-96" />
			</div>

			{/* Category Filter Skeleton */}
			<div className="mt-10 flex flex-wrap justify-center gap-3">
				<div className="bg-muted/50 h-10 w-32 animate-pulse rounded-md" />
				<div className="bg-muted/50 h-10 w-32 animate-pulse rounded-md" />
			</div>

			{/* Team Grid Skeleton */}
			<div className="mx-auto mt-14 max-w-7xl">
				{/* Mobile Carousel Skeleton */}
				<div className="bg-muted/50 mx-auto h-[350px] w-full max-w-[280px] animate-pulse rounded-md sm:hidden" />

				{/* Desktop Grid Skeleton */}
				<div className="mt-4 hidden grid-cols-1 gap-6 sm:grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
					{Array.from({ length: 10 }).map((_, index) => (
						<div key={index} className="h-full w-full p-2">
							<div className="bg-card/30 border-border flex h-full flex-col overflow-hidden rounded-lg border">
								{/* Image Skeleton */}
								<div className="bg-muted/50 h-64 w-full animate-pulse" />

								{/* Content Skeleton */}
								<div className="flex-1 space-y-3 p-4">
									{/* Name Skeleton */}
									<div className="bg-muted/50 h-6 w-3/4 animate-pulse rounded" />

									{/* Designation Skeleton */}
									<div className="bg-muted/30 h-4 w-1/2 animate-pulse rounded" />

									{/* Social Links Skeleton */}
									<div className="flex gap-2 pt-2">
										<div className="bg-accent/50 h-8 w-8 animate-pulse rounded-full" />
										<div className="bg-accent/50 h-8 w-8 animate-pulse rounded-full" />
										<div className="bg-accent/50 h-8 w-8 animate-pulse rounded-full" />
									</div>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>
		</main>
	);
}
