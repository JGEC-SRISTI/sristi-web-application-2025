import { Download, FileText } from "lucide-react";
import { MatrixButton } from "./MatrixButton";

export const BrochureSection = ({ brochureUrl }: { brochureUrl: string }) => (
	<div className="py-8 text-center">
		<FileText size={48} className="mx-auto mb-4 text-green-400 opacity-60" />
		<h3 className="mb-2 text-lg font-bold text-green-300">BROCHURE_AVAILABLE</h3>
		<p className="mb-6 text-sm text-green-400/60">ACCESS_EVENT_DOCUMENTATION</p>
		<MatrixButton
			href={brochureUrl}
			icon={<Download size={18} />}
			label="DOWNLOAD_BROCHURE"
			variant="primary"
			external
			fullWidth
		/>
	</div>
);
