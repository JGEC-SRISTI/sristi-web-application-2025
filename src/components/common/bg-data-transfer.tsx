import Spline from "@splinetool/react-spline/next";
import CanvasResizer from "./CanvasResizer";

export default function Background() {
	return (
		<div className="fixed top-0 left-0 -z-20 h-dvh w-dvw overflow-hidden">
			<Spline scene="https://prod.spline.design/yGsp9UsS-QON0wz0/scene.splinecode" />
			<CanvasResizer />
		</div>
	);
}
