import { Inter, Poppins } from "next/font/google";
import { AppProviders } from "../Providers";
import "./globals.css";

const inter = Inter({
	subsets: ["latin"],
	weight: ["400", "500", "600", "700"],
	display: "swap",
	variable: "--font-inter",
});

const poppins = Poppins({
	subsets: ["latin"],
	weight: ["400", "500", "600", "700"],
	display: "swap",
	variable: "--font-poppins",
});

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" className={`${inter.variable} ${poppins.variable} h-full antialiased`}>
			<body className="min-h-full flex flex-col">
				<AppProviders>{children}</AppProviders>
			</body>
		</html>
	);
}
