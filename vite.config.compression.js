/**
 * Compression configuration for Vite build
 * Install: npm install --save-dev vite-plugin-compression
 * 
 * Usage: Import and add to vite.config.js plugins array
 */

import viteCompression from 'vite-plugin-compression'

export function compressionPlugin() {
  return [
    // GZIP compression
    viteCompression({
      algorithm: 'gzip',
      ext: '.gz',
      threshold: 1024, // Only compress files larger than 1KB
      deleteOriginFile: false,
      verbose: true,
    }),
    // Brotli compression (better compression ratio)
    viteCompression({
      algorithm: 'brotliCompress',
      ext: '.br',
      threshold: 1024,
      deleteOriginFile: false,
      verbose: true,
    }),
  ]
}
