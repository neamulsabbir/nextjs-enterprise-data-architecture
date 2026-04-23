import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	compiler: {
		removeConsole: process.env.NODE_ENV === "production" ? { exclude: ["error", "warn"] } : false,
	},
	images: {
		remotePatterns: [
			{
				protocol: "https",
				hostname: "simpletree.s3.amazonaws.com",
				pathname: "/**",
			},
		],
	},
};

export default nextConfig;
