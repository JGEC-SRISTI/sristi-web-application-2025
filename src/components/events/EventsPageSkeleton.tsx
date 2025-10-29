export const EventsPageSkeleton = () => (
	<div className="mb-4 h-full animate-pulse bg-transparent px-4 py-20 sm:px-6 lg:px-8">
		{/* Header Section Skeleton */}
		<div className="mx-auto max-w-7xl text-center">
			<div className="inline-block">
				<div className="mx-auto h-16 w-96 rounded-lg bg-gradient-to-r from-green-400/20 to-teal-400/20"></div>
			</div>
			<div className="mx-auto mt-6 max-w-2xl">
				<div className="mx-auto mb-2 h-6 w-3/4 rounded bg-gray-300/20"></div>
				<div className="mx-auto h-6 w-2/3 rounded bg-gray-300/20"></div>
			</div>
		</div>

		{/* Category Pills Skeleton */}
		<div className="mx-auto mt-8 max-w-5xl sm:mt-10">
			<div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
				{[1, 2, 3, 4, 5].map((i) => (
					<div
						key={i}
						className="h-10 w-24 rounded-md border-2 border-green-400/30 bg-green-400/10 sm:w-32"
					></div>
				))}
			</div>
		</div>

		{/* Event Cards Skeleton */}
		<div className="mx-auto mt-16 max-w-7xl">
			<div className="relative mx-auto max-w-7xl">
				<div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
					{/* Side card skeletons */}
					<div className="hidden opacity-50 lg:block">
						<div className="h-96 rounded-2xl border border-green-400/30 bg-green-400/10"></div>
					</div>

					{/* Center card skeleton */}
					<div>
						<div className="h-[500px] rounded-2xl border-2 border-green-400/40 bg-green-400/20">
							<div className="flex h-full flex-col p-6">
								<div className="mb-4 h-48 rounded-lg bg-green-400/30"></div>
								<div className="mb-3 h-8 w-3/4 rounded bg-green-400/30"></div>
								<div className="flex-1 space-y-2">
									<div className="h-4 w-full rounded bg-green-400/20"></div>
									<div className="h-4 w-5/6 rounded bg-green-400/20"></div>
									<div className="h-4 w-4/6 rounded bg-green-400/20"></div>
								</div>
								<div className="mt-4 flex gap-2">
									<div className="h-10 flex-1 rounded-lg bg-green-400/30"></div>
									<div className="h-10 w-20 rounded-lg bg-green-400/20"></div>
								</div>
							</div>
						</div>
					</div>

					{/* Side card skeletons */}
					<div className="hidden opacity-50 lg:block">
						<div className="h-96 rounded-2xl border border-green-400/30 bg-green-400/10"></div>
					</div>
				</div>

				{/* Navigation Arrows Skeleton */}
				<div className="pointer-events-none absolute top-1/2 right-0 left-0 flex -translate-y-1/2 justify-between px-4">
					<div className="h-12 w-12 rounded-full border border-green-400/30 bg-green-400/20"></div>
					<div className="h-12 w-12 rounded-full border border-green-400/30 bg-green-400/20"></div>
				</div>
			</div>

			{/* Dots Skeleton */}
			<div className="mt-8 flex justify-center gap-2">
				{[1, 2, 3, 4, 5].map((i) => (
					<div key={i} className="h-2 w-2 rounded-full bg-green-400/30"></div>
				))}
			</div>
		</div>
	</div>
);
