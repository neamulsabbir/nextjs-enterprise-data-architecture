/**
 * Shared list contracts so query hooks and UI can share pagination/cursor
 * expectations without calling HTTP from components.
 */
export type OffsetPagination = {
	/** 1-based page index (tweak to match your backend contract). */
	page: number;
	limit: number;
	total: number;
	totalPages?: number;
};

export type ListResult<TItem> = {
	data: TItem[];
	meta: OffsetPagination;
};

export type CursorListResult<TItem> = {
	data: TItem[];
	nextCursor: string | null;
};
