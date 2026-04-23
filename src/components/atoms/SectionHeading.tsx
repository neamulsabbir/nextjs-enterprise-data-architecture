import type { ReactNode } from "react";

type SectionHeadingProps = {
	children: ReactNode;
	className?: string;
};

export function SectionHeading({ children, className = "" }: SectionHeadingProps) {
	return (
		<h1
			className={`font-montserrat text-[2.5rem] font-normal leading-[1.08] tracking-[-0.02em] text-process-primary sm:text-5xl sm:leading-[1.06] lg:text-[3.25rem] lg:leading-[1.05] ${className}`.trim()}
		>
			{children}
		</h1>
	);
}
