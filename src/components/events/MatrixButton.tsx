import Link from "next/link";

export const MatrixButton = ({
	href,
	onClick,
	icon,
	label,
	variant = "primary",
	external = false,
	fullWidth = false,
}: {
	href?: string;
	onClick?: () => void;
	icon?: React.ReactNode;
	label: string;
	variant?: "primary" | "secondary";
	external?: boolean;
	fullWidth?: boolean;
}) => {
	const className = `
    flex items-center justify-center px-4 xs:px-6 py-2.5 xs:py-3 font-mono text-xs xs:text-sm font-bold rounded-lg transition-all duration-300 border backdrop-blur-sm
    ${fullWidth ? "w-full" : ""}
    ${
		variant === "primary"
			? "border-green-400 bg-green-400/10 text-green-300 hover:bg-green-400/20 hover:glow hover:border-green-300"
			: "border-gray-400/30 bg-gray-400/5 text-gray-300 hover:bg-gray-400/10 hover:border-gray-300"
	}
  `;

	if (href) {
		if (external) {
			return (
				<a href={href} target="_blank" rel="noopener noreferrer" className={className}>
					{icon}
					<span className="ml-2">{label}</span>
				</a>
			);
		}
		return (
			<Link href={href} className={className}>
				{icon}
				<span className="ml-2">{label}</span>
			</Link>
		);
	}

	return (
		<button onClick={onClick} className={className}>
			{icon}
			<span className="ml-2">{label}</span>
		</button>
	);
};
