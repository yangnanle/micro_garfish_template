import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { resolve } from 'path';
import legacy from '@vitejs/plugin-legacy';

export default defineConfig({
    plugins: [
        vue(),
        legacy({
            targets: ['defaults', 'IE 11'],
            additionalLegacyPolyfills: ['regenerator-runtime/runtime'],
        }),
    ],
    base: 'http://localhost:3002/',
    server: {
        port: 3002,
        cors: true,
        origin: 'http://localhost:3002',
    },
    resolve: {
        alias: {
            '@': resolve(__dirname, 'src'),
        },
    },
    css: {
        preprocessorOptions: {
            less: {
                javascrptEnabled: true,
            },
        },
    },
});
