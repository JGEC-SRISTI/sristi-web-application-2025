export const EventSkeleton = () => (
	<div className="xs:mt-20 xs:p-4 relative mt-16 min-h-screen animate-pulse overflow-hidden bg-black/10 p-3 font-mono text-green-400 sm:p-6">
		<div className="xs:px-4 xs:py-6 relative z-20 container mx-auto px-2 py-4 sm:py-8">
			{/* Navigation Skeleton */}
			<nav className="xs:mb-8 mb-6 flex items-center justify-between">
				<div className="h-10 w-32 rounded-lg border border-green-400/30 bg-green-400/10"></div>
				<div className="flex items-center space-x-2">
					<div className="h-2 w-2 rounded-full bg-green-400/30"></div>
					<div className="h-4 w-24 rounded bg-green-400/10"></div>
				</div>
			</nav>

			{/* Header Skeleton */}
			<div className="xs:mb-8 mb-6">
				<div className="xs:mb-4 xs:gap-3 mb-3 flex flex-wrap gap-2">
					<div className="h-6 w-20 rounded-full border border-green-400/30 bg-green-400/10"></div>
					<div className="h-6 w-24 rounded-full border border-cyan-400/30 bg-cyan-400/10"></div>
				</div>
				<div className="xs:h-12 h-10 w-3/4 max-w-2xl rounded bg-green-400/20 sm:h-14"></div>
			</div>

			<div className="xs:mb-8 xs:gap-6 mb-6 grid gap-4 sm:gap-8 lg:grid-cols-2">
				{/* Image Skeleton */}
				<div className="xs:space-y-6 space-y-4">
					<div className="mx-auto w-full max-w-md">
						<div className="xs:rounded-xl aspect-[4/5] rounded-lg border border-green-400/30 bg-green-400/10"></div>
					</div>
				</div>

				{/* Details Skeleton */}
				<div className="xs:space-y-6 space-y-4">
					{/* Stats Cards */}
					<div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
						{[1, 2, 3, 4].map((i) => (
							<div
								key={i}
								className="xs:p-4 rounded-lg border border-green-400/30 bg-green-400/5 p-3"
							>
								<div className="mb-2 h-4 w-16 rounded bg-green-400/20"></div>
								<div className="h-5 w-20 rounded bg-green-400/30"></div>
							</div>
						))}
					</div>

					{/* Tabs Skeleton */}
					<div className="flex border-b border-green-400/20">
						<div className="h-10 w-32 rounded-t border-b-2 border-green-400 bg-green-400/10"></div>
					</div>

					{/* Content Skeleton */}
					<div className="xs:p-6 rounded-lg border border-green-400/30 bg-black/60 p-4 backdrop-blur-sm">
						<div className="space-y-3">
							<div className="h-6 w-48 rounded bg-green-400/20"></div>
							<div className="space-y-2">
								<div className="h-4 w-full rounded bg-green-400/10"></div>
								<div className="h-4 w-5/6 rounded bg-green-400/10"></div>
								<div className="h-4 w-4/6 rounded bg-green-400/10"></div>
							</div>
						</div>
					</div>

					{/* Buttons Skeleton */}
					<div className="flex flex-col gap-4 sm:flex-row">
						<div className="h-12 flex-1 rounded-lg border border-green-400/30 bg-green-400/10"></div>
						<div className="h-12 flex-1 rounded-lg border border-gray-400/30 bg-gray-400/10"></div>
					</div>
				</div>
			</div>
		</div>
	</div>
);
