import type { AxiosProgressEvent } from "axios";
import { apiClients } from "@/src/lib/api/clients";

export type UploadFileResult = {
	url: string;
	id: string;
};

type UploadInput = {
	file: File;
	/** Optional extra form fields. */
	extra?: Record<string, string>;
	/** 0-100 for UI progress. */
	onProgress?: (percent: number) => void;
};

/**
 * `multipart/form-data` upload with progress, isolated from any React component.
 */
export async function uploadFile({ file, extra, onProgress }: UploadInput): Promise<UploadFileResult> {
	const form = new FormData();
	form.append("file", file, file.name);
	if (extra) {
		for (const [k, v] of Object.entries(extra)) {
			form.append(k, v);
		}
	}
	// If uploads live on `order` instead, change to `apiClients.order` (same 3 base URLs pattern).
	const { data } = await apiClients.fleet.post<UploadFileResult>("/v1/files", form, {
		headers: { "Content-Type": "multipart/form-data" },
		onUploadProgress: (e: AxiosProgressEvent) => {
			if (e.total) {
				const percent = Math.round((e.loaded * 100) / e.total);
				onProgress?.(percent);
			}
		},
	});
	return data;
}
