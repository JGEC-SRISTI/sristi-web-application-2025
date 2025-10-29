import Link, { LinkProps } from "next/link";
import React from "react";

interface CustomLinkProps extends LinkProps {
	disabled?: boolean;
	className?: string;
	children: React.ReactNode;
}

const CustomLink = React.forwardRef<HTMLAnchorElement, CustomLinkProps>(
	({ children, className = "", ...props }, ref) => {
		const handleClick = (e: React.MouseEvent<HTMLAnchorElement | HTMLSpanElement>) => {
			if (props.disabled) {
				e.preventDefault();
				e.stopPropagation();
				return;
			}
			props.onClick?.(e as React.MouseEvent<HTMLAnchorElement>);
		};
		if (props.disabled) {
			return (
				<span
					ref={ref as React.Ref<HTMLSpanElement>}
					className={`cursor-not-allowed text-gray-400 ${className}`}
					aria-disabled="true"
					onClick={handleClick}
				>
					{children}
				</span>
			);
		}
		return (
			<Link ref={ref} className={className} {...props} onClick={handleClick}>
				{children}
			</Link>
		);
	}
);
CustomLink.displayName = "CustomLink";
export default CustomLink;
