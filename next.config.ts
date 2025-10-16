import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	reactStrictMode: true, // optional but recommended
	experimental: { optimizeCss: false },
	images: {
		remotePatterns: [
			{
				protocol: "https",
				hostname: "wzuevbkilhnsvmfurcoj.supabase.co",
				pathname: "/storage/v1/object/public/**",
			},
		],
	},
  
	// Next.js automatically accepts connections from local network IPs in development
	// No need to explicitly configure 192.168.*.* addresses
};

export default nextConfig;
