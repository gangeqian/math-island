import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig, type Plugin } from 'vitest/config';

/**
 * 构建后把 SW 的占位符替换为本次构建的版本与真实资源清单。
 * 每次构建 sw.js 内容都会变化，浏览器才会重新安装 Service Worker，
 * 进而清掉旧缓存并把还停留在旧 HTML 的页面导航到新版。
 */
function stampServiceWorker(): Plugin {
  return {
    name: 'stamp-service-worker',
    apply: 'build',
    closeBundle() {
      const root = process.cwd();
      const swPath = resolve(root, 'dist/sw.js');
      const htmlPath = resolve(root, 'dist/index.html');
      const sw = readFileSync(swPath, 'utf8');
      const html = readFileSync(htmlPath, 'utf8');
      const assets = Array.from(
        html.matchAll(/(?:src|href)="(\.\/assets\/[^"]+)"/g),
        (match) => match[1],
      );
      const buildId = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
      writeFileSync(
        swPath,
        sw.replaceAll('__BUILD_ID__', buildId).replaceAll('__HASHED_ASSETS__', JSON.stringify(assets)),
      );
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [stampServiceWorker()],
  build: {
    target: 'es2020',
    outDir: 'dist',
    assetsInlineLimit: 4096,
  },
  test: {
    environment: 'node',
    include: ['tests/unit/**/*.test.ts'],
  },
});
