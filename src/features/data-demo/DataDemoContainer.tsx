"use client";

import { DataDemoList } from "@/src/components/organisms/DataDemoList/DataDemoList";
import { useFileUpload } from "@/src/lib/query/hooks";
import { appKeys } from "@/src/lib/query/keys";
import { useQueryClient } from "@tanstack/react-query";
import { signIn } from "next-auth/react";
import { useMemo, useState } from "react";
import { useCreateProductOptimistic, useProductsList } from "./hooks/useProductsQueries";

/**
 * **Feature container (client)**: composes data hooks and passes **props** into the organism.
 * No axios, no `products.api`—those are confined to the feature `hooks` + `data/services` layers.
 */
export function DataDemoContainer() {
	const queryClient = useQueryClient();

	const { data: listData, isLoading: listLoading, error: listError } = useProductsList();

	const create = useCreateProductOptimistic();
	const [optimisticNote, setOptimisticNote] = useState<string | undefined>(undefined);

	/** Re-wrap mutate to set demo copy when optimistic run starts. */
	const runOptimisticCreate = () => {
		setOptimisticNote("Optimistic item appended; backend may roll back the cache on error.");
		create.mutate(
			{ name: "New item", sku: `OPT-${Date.now()}`, priceCents: 100 },
			{
				onSettled: () => {
					setTimeout(() => setOptimisticNote(undefined), 1200);
				},
			},
		);
	};

	const fileUploadKey = useMemo(() => appKeys.products.all(), []);
	const {
		mutate: upload,
		progress,
		isPending: uploadPending,
		resetProgress,
	} = useFileUpload({
		client: queryClient,
		invalidateOnSuccess: () => [fileUploadKey],
	});

	const onSignIn = () => {
		void signIn("credentials", { email: "demo@kds.local", callbackUrl: "/example-data", redirect: true });
	};

	return (
		<div>
			<div className="mb-2 flex flex-wrap items-center justify-end gap-2 px-4 pt-2">
				<button
					type="button"
					className="rounded border border-neutral-300 px-3 py-1 text-sm"
					onClick={runOptimisticCreate}
					disabled={create.isPending}
				>
					Optimistic create (POST; needs API)
				</button>
			</div>
			<DataDemoList
				products={listData?.data}
				error={listError}
				onSignIn={onSignIn}
				optimisticNote={optimisticNote}
				uploadProgress={progress}
				uploading={uploadPending}
				onPickFile={(file) => {
					resetProgress();
					upload({ file, extra: { source: "demo" } });
				}}
			/>
		</div>
	);
}
