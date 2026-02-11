/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // Reduce bundle size by disabling server-side image optimization
  images: {
    unoptimized: true, // This serves images as-is without Next.js optimization
  },

  // Enable compression
  compress: true,

  // Reduce webpack output size
  trailingSlash: true,

  // Reduce bundle size further
  experimental: {
    // Optimize imports to reduce bundle size
    optimizePackageImports: ['@heroicons/react'],
  },

  // Configure webpack for smaller bundles
  webpack: (config, { isServer, dev }) => {
    // Exclude unnecessary files from the build
    config.module.rules.push({
      test: /\.(png|jpe?g|gif|svg|webp)$/i,
      use: {
        loader: 'url-loader',
        options: {
          limit: 1000, // Only inline very small images
          publicPath: '/_next/static/images',
          outputPath: 'static/images',
          name: '[name].[hash:7].[ext]',
        },
      },
    });

    return config;
  },
};

module.exports = nextConfig