import React from "react";

const Loading = () => {
	return (
		<div className="flex min-h-screen items-center justify-center bg-black text-white">
			<div className="flex flex-col items-center gap-4">
				<div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-300 border-t-blue-500" />
				<p className="text-sm tracking-wide text-gray-400">Loading, please wait...</p>
			</div>
		</div>
	);
};

export default Loading;
