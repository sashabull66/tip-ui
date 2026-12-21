const transpileModules = require('next-transpile-modules');
const bundleAnalyzer = require('@next/bundle-analyzer');
const webpack = require('webpack');
const path = require('path');
const fs = require('fs');

// Modules

const withTranspileModules = transpileModules(['@alfalab/core-components']);
const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
  openAnalyzer: process.env.ANALYZE === 'true',
});

const packageJsonPath = path.resolve(__dirname, 'package.json');
const packageJson = fs.readFileSync(packageJsonPath, 'utf8');
const packageJsonObj = JSON.parse(packageJson);
const version = packageJsonObj.version;

// Config

const nextConfig = {
  reactStrictMode: false, // см. "/docs/project-features/index.md"
  // Статический экспорт для GitHub Pages.
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  eslint: {
    ignoreDuringBuilds: true,
  },

  webpack(config) {
    config.module.rules.push({
      test: /\.svg$/i,
      issuer: /\.[jt]sx?$/,
      use: ['@svgr/webpack'],
    });

    config.plugins.push(
      new webpack.DefinePlugin({
        'process.env.version': JSON.stringify(version),
      })
    );

    return config;
  },
};

const buildConfig = () => {
  const plugins = [withTranspileModules, withBundleAnalyzer];

  const config = plugins.reduce((acc, next) => next(acc), {
    ...nextConfig,
  });

  return config;
};

module.exports = buildConfig;
