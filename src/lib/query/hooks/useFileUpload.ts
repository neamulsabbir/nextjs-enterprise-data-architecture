import { useCallback, useState } from "react";
import {
	useMutation,
	type UseMutationResult,
	type QueryKey,
	type QueryClient,
	type UseMutationOptions,
	type MutationFunctionContext,
} from "@tanstack/react-query";
import { uploadFile, type UploadFileResult } from "@/src/data/services/files.api";

type UploadArgs = { file: File; extra?: Record<string, string> };

type FileUploadConfig<TData extends UploadFileResult> = {
	mutationFn?: (a: UploadArgs) => Promise<TData>;
	invalidateOnSuccess?: () => readonly QueryKey[] | void;
	client: QueryClient;
} & Pick<UseMutationOptions<TData, Error, UploadArgs, unknown>, "onError" | "onSettled" | "onSuccess">;

/**
 * Multipart upload with 0-100% progress, backed by the **service** `uploadFile` by default.
 * Progress is local UI state: TanStack’s mutation has no first-class "percent" field.
 */
export function useFileUpload<TData extends UploadFileResult = UploadFileResult>(
	config: FileUploadConfig<TData>
): UseMutationResult<TData, Error, UploadArgs, unknown> & { progress: number; resetProgress: () => void } {
	const { mutationFn, invalidateOnSuccess, client, onSuccess, onError, onSettled } = config;
	const [progress, setProgress] = useState(0);
	const resetProgress = useCallback(() => setProgress(0), []);

	const mut = useMutation<TData, Error, UploadArgs, unknown>({
		mutationFn: async (vars) => {
			if (mutationFn) {
				return mutationFn(vars);
			}
			return uploadFile({ ...vars, onProgress: setProgress }) as Promise<TData>;
		},
		onSuccess: (data, variables, onMutateResult, context: MutationFunctionContext) => {
			const keys = invalidateOnSuccess?.();
			if (keys) {
				for (const k of keys) {
					void client.invalidateQueries({ queryKey: k });
				}
			}
			onSuccess?.(data, variables, onMutateResult, context);
		},
		onError,
		onSettled,
	});

	return { ...mut, progress, resetProgress };
}
