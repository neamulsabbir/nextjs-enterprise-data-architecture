export function formatCurrency(value: number) {
	return new Intl.NumberFormat("en-US", {
		style: "currency",
		currency: "BDT",
		maximumFractionDigits: 2,
	}).format(value);
}

export function oneBreakOnly(text: string) {
	if (typeof text !== "string") return "";

	let used = false;

	return text.replace(/\s*\\r\s*/g, () => {
		if (!used) {
			used = true;
			return "\n"; // first \\r → real line break
		}
		return " "; // rest \\r → just space
	});
}
