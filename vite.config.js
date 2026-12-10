import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

/**
 * Serves the root `full image/` and `objects/` folders directly during dev/preview
 * and copies them into `dist/` on production build so existing asset folders stay
 * untouched as the single source of truth with zero broken paths.
 */
function serveWorkspaceAssetsPlugin() {
  const rootDir = __dirname;
  const mounts = [
    { urlPrefix: '/full-image/', diskDir: path.join(rootDir, 'full image'), distDir: 'full-image' },
    { urlPrefix: '/objects/', diskDir: path.join(rootDir, 'objects'), distDir: 'objects' },
  ];

  const attachStaticMiddleware = (middlewares) => {
    middlewares.use((req, res, next) => {
      if (!req.url) return next();
      const cleanUrl = decodeURIComponent(req.url.split('?')[0]);
      for (const mount of mounts) {
        if (cleanUrl.startsWith(mount.urlPrefix)) {
          const relPath = cleanUrl.slice(mount.urlPrefix.length).replace(/^\/+/, '');
          const filePath = path.resolve(mount.diskDir, relPath);
          if (filePath.startsWith(mount.diskDir) && fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
            const ext = path.extname(filePath).toLowerCase();
            if (ext === '.png') res.setHeader('Content-Type', 'image/png');
            else if (ext === '.jpg' || ext === '.jpeg') res.setHeader('Content-Type', 'image/jpeg');
            else if (ext === '.webp') res.setHeader('Content-Type', 'image/webp');
            fs.createReadStream(filePath).pipe(res);
            return;
          }
        }
      }
      next();
    });
  };

  return {
    name: 'serve-workspace-assets',
    configureServer(server) {
      attachStaticMiddleware(server.middlewares);
    },
    configurePreviewServer(server) {
      attachStaticMiddleware(server.middlewares);
    },
    closeBundle() {
      const outRoot = path.join(rootDir, 'dist');
      if (!fs.existsSync(outRoot)) return;
      for (const mount of mounts) {
        if (!fs.existsSync(mount.diskDir)) continue;
        const targetDir = path.join(outRoot, mount.distDir);
        fs.mkdirSync(targetDir, { recursive: true });
        for (const entry of fs.readdirSync(mount.diskDir)) {
          const srcFile = path.join(mount.diskDir, entry);
          const destFile = path.join(targetDir, entry);
          if (fs.statSync(srcFile).isFile()) {
            fs.copyFileSync(srcFile, destFile);
          }
        }
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), serveWorkspaceAssetsPlugin()],
});
