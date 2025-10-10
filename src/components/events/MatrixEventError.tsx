import Link from "next/link";
import { MatrixButton } from "./MatrixButton";

export const MatrixError = ({ onRetry }: { onRetry: () => void }) => (
	<div className="flex min-h-screen items-center justify-center bg-black">
		<div className="text-center">
			<div className="glitch mb-4 text-2xl text-red-400">SYSTEM_ERROR</div>
			<div className="mb-6 text-green-400">EVENT_MATRIX_NOT_FOUND</div>
			<div className="flex justify-center gap-4">
				<MatrixButton onClick={onRetry} label="RETRY_CONNECTION" variant="primary" />
				<Link href="/events">
					<MatrixButton label="RETURN_TO_MATRIX" variant="secondary" />
				</Link>
			</div>
		</div>
	</div>
);
