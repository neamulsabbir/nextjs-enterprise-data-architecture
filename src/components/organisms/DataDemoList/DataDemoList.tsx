import { type Product } from "@/src/data/types/product";
import { HttpServiceError } from "@/src/lib/api/axios/http-error";

type Props = {
	products: Product[] | undefined;
	/** `react-query` v5 may surface `unknown` errors. */
	error: unknown;
	onSignIn: () => void;

	uploadProgress: number;
	uploading: boolean;
	onPickFile: (file: File) => void;
	/** Set when a mutation is optimistically appending. */
	optimisticNote?: string;
};

/**
 * **Organism**: data via props only—no `axios`, no hooks. Keeps UI portable and testable
 * in Storybook with mocked props.
 */
export function DataDemoList(props: Props) {
	const { products, error, onSignIn, uploadProgress, uploading, onPickFile, optimisticNote } = props;

	return (
		<div className="mx-auto max-w-3xl space-y-6 p-6 font-sans text-[var(--foreground)]">
			<header>
				<h1 className="text-2xl font-semibold">Data layer demo (client + TanStack Query)</h1>
				<p className="mt-2 text-sm text-neutral-600">
					List comes from the **service** via `useGetList`. Sign in to attach a NextAuth access token to axios
					(see interceptors). Without a real API, you will see a normalized <code>HttpServiceError</code>{" "}
					below.
				</p>
			</header>

			{optimisticNote && (
				<p className="rounded border border-amber-300 bg-amber-50 p-2 text-sm text-amber-900">
					{optimisticNote}
				</p>
			)}

			{error != null && (
				<div className="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-800">
					{error instanceof HttpServiceError
						? error.message
						: error instanceof Error
							? error.message
							: String(error)}
					{error instanceof HttpServiceError && error.options.status ? ` (HTTP ${error.options.status})` : ""}
				</div>
			)}
			{products && products.length > 0 && (
				<ul className="divide-y rounded border border-neutral-200">
					{products.map((p) => (
						<li key={p.id} className="flex justify-between gap-2 px-3 py-2 text-sm">
							<span className="font-medium">{p.name}</span>
							<span className="text-neutral-600">{p.sku}</span>
						</li>
					))}
				</ul>
			)}

			<section className="space-y-2">
				<h2 className="text-lg font-medium">File upload (multipart + progress)</h2>
				<p className="text-sm text-neutral-600">
					Uses the file axios instance + `useFileUpload` (service: `files.api.ts`).
				</p>
				<input
					type="file"
					onChange={(e) => {
						const f = e.target.files?.[0];
						if (f) onPickFile(f);
					}}
					disabled={uploading}
					className="text-sm"
				/>
				{uploading && <p className="text-sm text-neutral-500">Uploading: {uploadProgress}%</p>}
			</section>
		</div>
	);
}
