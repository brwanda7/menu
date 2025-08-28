/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true, // Keep if you want unoptimized images
    remotePatterns: [
      {
        protocol: "https",
        hostname: "alhea-2.vercel.app",
      },
      {
        protocol: "https",
        hostname: "files.edgestore.dev",
      },
      {
        protocol: "https",
        hostname: "flowbite.s3.amazonaws.com",
      },
    ],
  },

  webpack(config) {
    config.module.rules.push({
      test: /pdf\.worker\.js$/,
      use: { loader: 'worker-loader' },
    });
    return config;
  },
};

export default nextConfig;
