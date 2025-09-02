import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

// https://vite.dev/config/
export default defineConfig({
    plugins: [react()],
    base: 'http://localhost:3001/',
    resolve: {
        alias: [
            {
                find: '@',
                replacement: resolve(__dirname, './src'),
            },
            {
                find: '@components',
                replacement: resolve(__dirname, './src/components'),
            },
        ],
        extensions: ['.js', '.ts', '.jsx', '.tsx', '.json'], // 可省略后缀
    },
    build: {
        outDir: 'dist',
        lib: {
            entry: 'src/provider.tsx', // 入口指向 provider
            name: 'reactApp',
            formats: ['umd'], // 保证 Garfish 能识别
        },
        rollupOptions: {
            external: ['react', 'react-dom'], // React 子应用共享主应用 React
            output: {
                globals: { react: 'React', 'react-dom': 'ReactDOM' },
            },
        },
    },
    server: {
        port: 3001,
        cors: true,
        // origin: 'http://localhost:3001',
        fs: { strict: false },
    },
});
