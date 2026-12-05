import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
export default defineConfig(function (_a) {
    var command = _a.command, mode = _a.mode;
    var proxyTarget = command === 'serve'
        ? loadEnv(mode, __dirname, 'VITE_API_URL').VITE_API_URL || 'http://127.0.0.1:4000'
        : undefined;
    return {
        plugins: [react()],
        resolve: {
            alias: {
                '@shared': path.resolve(__dirname, '../shared/src'),
                '@': path.resolve(__dirname, './src'),
            },
        },
        server: {
            port: 3000,
            proxy: proxyTarget ? {
                '/api': { target: proxyTarget, changeOrigin: true },
                '/health': { target: proxyTarget, changeOrigin: true },
            } : undefined,
        },
        build: {
            outDir: 'dist',
            sourcemap: true,
        },
    };
});
