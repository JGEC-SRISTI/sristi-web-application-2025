import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	reactStrictMode: true, // optional but recommended
	experimental: {},
	images: {
		remotePatterns: [
			{
				protocol: "https",
				hostname: "wzuevbkilhnsvmfurcoj.supabase.co",
				pathname: "/storage/v1/object/public/**",
			},
		],
	},
};

export default nextConfig;
