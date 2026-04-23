"use client";

type QuantityButtonProps = {
	label: string;
	children: string;
	onClick: () => void;
};

export function QuantityButton({ label, children, onClick }: QuantityButtonProps) {
	return (
		<button
			type="button"
			aria-label={label}
			onClick={onClick}
			className="flex h-7 w-7 items-center justify-center rounded-full bg-process-cream text-sm text-process-primary transition hover:bg-process-gold/20"
		>
			{children}
		</button>
	);
}
