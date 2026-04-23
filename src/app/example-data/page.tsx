import { DataDemoContainer } from "@/src/features/data-demo/DataDemoContainer";

/**
 * This route ships a full client subtree (`DataDemoContainer` is `"use client"`)
 * to demonstrate the production data layer: no `fetch` in the page file.
 */
export default function ExampleDataPage() {
	return <DataDemoContainer />;
}
