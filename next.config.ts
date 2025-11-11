import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	reactStrictMode: true, // optional but recommended
	experimental: {
		optimizeCss: false,
		// Enable optimized package imports (works with both Webpack and Turbopack)
		optimizePackageImports: ['lucide-react', 'framer-motion', '@radix-ui/react-icons'],
	},
	images: {
		remotePatterns: [
			{
				protocol: "https",
				hostname: "wzuevbkilhnsvmfurcoj.supabase.co",
				pathname: "/storage/v1/object/public/**",
			},
			{
				protocol: "https",
				hostname: "lh3.googleusercontent.com",
			},
		],
		// Disable image optimization to avoid Vercel limits
		unoptimized: true,
		// Image optimization settings (disabled when unoptimized: true)
		// formats: ['image/avif', 'image/webp'],
		// deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
		// imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
		// minimumCacheTTL: 60,
	},

	// Next.js automatically accepts connections from local network IPs in development
	// No need to explicitly configure 192.168.*.* addresses
};

export default nextConfig;
