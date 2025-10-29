export default function ContactSkeleton() {
	return (
		<div className="grid min-h-screen grid-cols-1 items-start justify-center pt-10 md:mt-10 md:min-h-0 md:items-center md:pt-0">
			{/* Header Skeleton */}
			<div className="mx-auto mt-10 max-w-7xl text-center font-mono md:mt-20">
				<div className="bg-muted/50 mx-auto h-12 w-64 animate-pulse rounded-md sm:w-96" />
				<div className="bg-muted/30 mx-auto mt-4 h-6 w-80 animate-pulse rounded-md sm:w-96" />
			</div>

			{/* Contact Form Skeleton */}
			<div className="mx-auto mt-8 w-full max-w-4xl px-4 md:mt-5">
				<div className="border-border bg-card/30 animate-pulse space-y-8 rounded-lg border p-6 sm:p-8 md:space-y-4">
					{/* Form Fields */}
					<div className="space-y-6 md:space-y-4">
						{/* Name Field */}
						<div>
							<div className="bg-muted/50 mb-2 h-4 w-16 rounded" />
							<div className="bg-muted/40 h-14 w-full rounded md:h-10" />
						</div>

						{/* Email Field */}
						<div>
							<div className="bg-muted/50 mb-2 h-4 w-16 rounded" />
							<div className="bg-muted/40 h-14 w-full rounded md:h-10" />
						</div>

						{/* Subject Field */}
						<div>
							<div className="bg-muted/50 mb-2 h-4 w-20 rounded" />
							<div className="bg-muted/40 h-14 w-full rounded md:h-10" />
						</div>

						{/* Message Field */}
						<div>
							<div className="bg-muted/50 mb-2 h-4 w-20 rounded" />
							<div className="bg-muted/40 h-48 w-full rounded md:h-32" />
						</div>

						{/* Submit Button */}
						<div className="bg-accent/50 h-14 w-full rounded sm:w-32 md:h-12" />
					</div>
				</div>
			</div>
		</div>
	);
}
