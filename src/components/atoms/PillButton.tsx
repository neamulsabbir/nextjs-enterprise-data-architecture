"use client";

import { oneBreakOnly } from "@/src/utils";

type PillButtonProps = {
	label: string;
	active?: boolean;
	onClick: () => void;
	className?: string;
};

export function PillButton({ label, active = false, onClick, className = "" }: PillButtonProps) {
	return (
		<button
			type="button"
			onClick={onClick}
			className={[
				"whitespace-nowrap rounded-full px-3.5 py-1.5 text-[11px] font-medium transition-all sm:text-xs",
				active
					? "bg-process-primary text-white shadow-[0_16px_30px_rgba(15,23,42,0.16)]"
					: "bg-process-cream text-process-muted hover:bg-white hover:text-process-primary",
				className,
			]
				.filter(Boolean)
				.join(" ")}
		>
			<span dangerouslySetInnerHTML={{ __html: oneBreakOnly(label) }} className="leading-none" />
			{label}
		</button>
	);
}
