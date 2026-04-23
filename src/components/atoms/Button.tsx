"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
	children: ReactNode;
	variant?: ButtonVariant;
	size?: ButtonSize;
	fullWidth?: boolean;
};

const variantClasses: Record<ButtonVariant, string> = {
	primary:
		"bg-process-green text-white shadow-[0_20px_40px_rgba(66,84,71,0.18)] hover:bg-[#36453a]",
	secondary:
		"border border-white/70 bg-white/70 text-process-primary shadow-[0_16px_30px_rgba(15,23,42,0.06)] backdrop-blur-xl hover:bg-white",
	ghost:
		"bg-transparent text-process-muted hover:bg-white/50 hover:text-process-primary",
};

const sizeClasses: Record<ButtonSize, string> = {
	sm: "h-7 px-2.5 text-[11px]",
	md: "h-9 px-3.5 text-xs",
	lg: "h-10 px-4 text-sm",
};

export function Button({
	children,
	className = "",
	variant = "primary",
	size = "md",
	fullWidth = false,
	type = "button",
	...props
}: ButtonProps) {
	return (
		<button
			type={type}
			className={[
				"inline-flex items-center justify-center rounded-2xl font-medium tracking-[-0.01em] transition-all duration-200",
				"focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-process-gold/60 focus-visible:ring-offset-2 focus-visible:ring-offset-process-cream",
				"disabled:cursor-not-allowed disabled:opacity-50",
				variantClasses[variant],
				sizeClasses[size],
				fullWidth ? "w-full" : "",
				className,
			]
				.filter(Boolean)
				.join(" ")}
			{...props}
		>
			{children}
		</button>
	);
}
