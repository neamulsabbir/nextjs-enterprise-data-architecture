"use client";

import type { ReactNode } from "react";

type ModalProps = {
	open: boolean;
	title: string;
	description?: string;
	children: ReactNode;
	onClose: () => void;
};

export function Modal({ open, title, description, children, onClose }: ModalProps) {
	if (!open) {
		return null;
	}

	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center p-4">
			<button
				type="button"
				aria-label="Close modal"
				className="absolute inset-0 bg-slate-950/30 backdrop-blur-md"
				onClick={onClose}
			/>
			<div className="relative z-10 w-full max-w-2xl rounded-[28px] border border-white/60 bg-white/90 p-5 shadow-[0_30px_80px_rgba(15,23,42,0.18)] backdrop-blur-2xl sm:p-6">
				<div className="mb-5 flex items-start justify-between gap-4">
					<div>
						<h2 className="mt-2 font-montserrat text-xl text-process-primary">{title}</h2>
						{description ? <p className="mt-2 max-w-xl text-xs text-process-muted">{description}</p> : null}
					</div>
					<button
						type="button"
						className="flex h-9 w-9 items-center justify-center rounded-full bg-process-cream text-lg text-process-muted transition hover:text-process-primary"
						onClick={onClose}
					>
						×
					</button>
				</div>
				{children}
			</div>
		</div>
	);
}
