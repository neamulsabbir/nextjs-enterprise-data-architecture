"use client";

import type { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
	label?: string;
};

export function Input({ label, className = "", ...props }: InputProps) {
	return (
		<label className="flex w-full flex-col gap-1.5">
			{label ? (
				<span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-process-muted">
					{label}
				</span>
			) : null}
			<input
				className={[
					"h-10 w-full rounded-2xl border border-black/70 bg-white/75 px-3.5 text-xs text-process-primary shadow-[0_18px_38px_rgba(15,23,42,0.06)] backdrop-blur-xl outline-none transition",
					"placeholder:text-process-muted/70 focus:border-process-gold/60 focus:bg-white focus:ring-2 focus:ring-process-gold/30",
					className,
				]
					.filter(Boolean)
					.join(" ")}
				{...props}
			/>
		</label>
	);
}
