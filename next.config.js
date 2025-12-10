/** @type {import('next').NextConfig} */
const nextConfig = {
	// Netlify static hosting: disable built-in image optimization so local assets load without the image optimizer runtime
	images: {
		unoptimized: true,
	},
};

module.exports = nextConfig
