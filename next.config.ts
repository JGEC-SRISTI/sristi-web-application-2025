import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	reactStrictMode: true,          // optional but recommended
	experimental: {
	},
	// Next.js automatically accepts connections from local network IPs in development
	// No need to explicitly configure 192.168.*.* addresses
};

export default nextConfig;
