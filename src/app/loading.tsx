"use client";
import React from "react";
import ReactDOM from "react-dom";

export const Component = () => {
	return (
		<div className="relative aspect-square w-[65px]">
			<span className="animate-loaderAnim absolute rounded-[50px] shadow-[inset_0_0_0_3px] shadow-gray-800 dark:shadow-green-400" />
			<span className="animate-loaderAnim animation-delay absolute rounded-[50px] shadow-[inset_0_0_0_3px] shadow-gray-800 dark:shadow-green-400" />
			<style jsx>
				{`
					@keyframes loaderAnim {
						0% {
							inset: 0 35px 35px 0;
						}
						12.5% {
							inset: 0 35px 0 0;
						}
						25% {
							inset: 35px 35px 0 0;
						}
						37.5% {
							inset: 35px 0 0 0;
						}
						50% {
							inset: 35px 0 0 35px;
						}
						62.5% {
							inset: 0 0 0 35px;
						}
						75% {
							inset: 0 0 35px 35px;
						}
						87.5% {
							inset: 0 0 35px 0;
						}
						100% {
							inset: 0 35px 35px 0;
						}
					}
					.animate-loaderAnim {
						animation: loaderAnim 2s infinite;
					}
					.animation-delay {
						animation-delay: -1s;
					}
				`}
			</style>
		</div>
	);
};

const LoadingMemo = React.memo(() => (
	<div className="fixed z-[999] grid h-full w-full place-content-center p-4 antialiased backdrop-blur-xs">
		<Component />
	</div>
));
LoadingMemo.displayName = "Loading";

const Loader = () => ReactDOM.createPortal(<LoadingMemo />, document.body);
export default Loader;
