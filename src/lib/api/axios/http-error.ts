import type { AxiosError } from "axios";

/**
 * One normalized error shape for UI / logging, independent of transport.
 * Axios-specific details stay here so components never import axios types.
 */
export class HttpServiceError extends Error {
	readonly name = "HttpServiceError";

	constructor(
		readonly message: string,
		readonly options: {
			status?: number;
			code?: string;
			/** Correlation or request id from the backend when available. */
			requestId?: string;
			/** Unstructured payload the API might return. */
			details?: unknown;
			/** Set when a failure already passed through a refresh attempt. */
			alreadyRefreshed?: boolean;
		} = {}
	) {
		super(message);
	}
}

type Normalized = {
	status?: number;
	code?: string;
	details?: unknown;
};

/**
 * Tries to extract JSON error body from `AxiosError` without failing hard on odd APIs.
 */
export function toHttpServiceError(unknownError: unknown, fallbackMessage: string): HttpServiceError {
	if (unknownError instanceof HttpServiceError) {
		return unknownError;
	}

	const err = unknownError as AxiosError<unknown>;
	const response = err.response;
	const data = response?.data as { message?: string; error?: string; code?: string } | undefined;
	const text =
		typeof data === "string"
			? data
			: (data?.message ?? data?.error ?? err.message ?? response?.statusText ?? fallbackMessage);
	const n: Normalized = {
		status: response?.status,
		code: typeof data === "object" && data && "code" in data ? (data as { code?: string }).code : err.code,
		details: response?.data,
	};

	return new HttpServiceError(String(text), {
		...n,
		requestId: (response?.headers as Record<string, string | undefined>)["x-request-id"],
	});
}
