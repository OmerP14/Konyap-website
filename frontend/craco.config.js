// craco.config.js
const path = require("path");
require("dotenv").config();

// Check if we're in development/preview mode (not production build)
// Craco sets NODE_ENV=development for start, NODE_ENV=production for build
const isDevServer = process.env.NODE_ENV !== "production";

// Environment variable overrides
const config = {
  enableHealthCheck: process.env.ENABLE_HEALTH_CHECK === "true",
};

// Conditionally load health check modules only if enabled
let WebpackHealthPlugin;
let setupHealthEndpoints;
let healthPluginInstance;

if (config.enableHealthCheck) {
  WebpackHealthPlugin = require("./plugins/health-check/webpack-health-plugin");
  setupHealthEndpoints = require("./plugins/health-check/health-endpoints");
  healthPluginInstance = new WebpackHealthPlugin();
}

let webpackConfig = {
  eslint: {
    configure: {
      extends: ["plugin:react-hooks/recommended"],
      rules: {
        "react-hooks/rules-of-hooks": "error",
        "react-hooks/exhaustive-deps": "warn",
      },
    },
  },
  webpack: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
    configure: (webpackConfig) => {
      // Reduce watched directories
      webpackConfig.watchOptions = {
        ...webpackConfig.watchOptions,
        ignored: [
          "**/node_modules/**",
          "**/.git/**",
          "**/build/**",
          "**/dist/**",
          "**/coverage/**",
          "**/public/**",
        ],
      };

      // Production: split heavy vendor chunks so browsers can cache them separately
      if (!isDevServer) {
        webpackConfig.optimization = {
          ...webpackConfig.optimization,
          splitChunks: {
            chunks: "all",
            cacheGroups: {
              // Framer Motion kendi chunk'ında — büyük ama nadiren değişir
              framerMotion: {
                test: /[\\/]node_modules[\\/]framer-motion[\\/]/,
                name: "vendor-framer",
                chunks: "all",
                priority: 30,
              },
              // Leaflet harita kütüphanesi ayrı chunk
              leaflet: {
                test: /[\\/]node_modules[\\/](leaflet|react-leaflet)[\\/]/,
                name: "vendor-leaflet",
                chunks: "all",
                priority: 25,
              },
              // Supabase — büyük ve nadiren değişir, ayrı cache edilsin
              supabase: {
                test: /[\\/]node_modules[\\/]@supabase[\\/]/,
                name: "vendor-supabase",
                chunks: "all",
                priority: 28,
              },
              // dnd-kit — yalnızca admin panelinde kullanılır
              dndKit: {
                test: /[\\/]node_modules[\\/]@dnd-kit[\\/]/,
                name: "vendor-dnd",
                chunks: "all",
                priority: 22,
              },
              // Geri kalan node_modules
              vendors: {
                test: /[\\/]node_modules[\\/]/,
                name: "vendors",
                chunks: "all",
                priority: 10,
                reuseExistingChunk: true,
              },
            },
          },
        };
      }

      // Add health check plugin to webpack if enabled
      if (config.enableHealthCheck && healthPluginInstance) {
        webpackConfig.plugins.push(healthPluginInstance);
      }
      return webpackConfig;
    },
  },
};

webpackConfig.devServer = (devServerConfig) => {
  // Prevent Chrome from disk-caching dev server responses between refreshes.
  // Without these headers, Cmd+R serves stale JS/CSS chunks from disk cache;
  // only Cmd+Shift+R (which bypasses disk cache) would show new code.
  devServerConfig.headers = {
    ...devServerConfig.headers,
    "Cache-Control": "no-store, no-cache, must-revalidate",
    "Pragma": "no-cache",
    "Expires": "0",
  };

  // Add health check endpoints if enabled
  if (
    config.enableHealthCheck &&
    setupHealthEndpoints &&
    healthPluginInstance
  ) {
    const originalSetupMiddlewares = devServerConfig.setupMiddlewares;

    devServerConfig.setupMiddlewares = (middlewares, devServer) => {
      // Call original setup if exists
      if (originalSetupMiddlewares) {
        middlewares = originalSetupMiddlewares(middlewares, devServer);
      }

      // Setup health endpoints
      setupHealthEndpoints(devServer, healthPluginInstance);

      return middlewares;
    };
  }

  return devServerConfig;
};

module.exports = webpackConfig;
