"use client";

type StatusButtonProps = {
	label: string;
	active: boolean;
	onClick: () => void;
};

export function StatusButton({ label, active, onClick }: StatusButtonProps) {
	return (
		<button
			type="button"
			onClick={onClick}
			className={[
				"rounded-2xl border px-3.5 py-2 text-[11px] font-medium transition-all sm:text-xs",
				active
					? "border-process-green bg-process-green text-white shadow-[0_18px_38px_rgba(66,84,71,0.16)]"
					: "border-white/70 bg-process-cream text-process-muted hover:bg-white hover:text-process-primary",
			].join(" ")}
		>
			{label}
		</button>
	);
}
