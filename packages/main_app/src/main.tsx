import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { BrowserRouter } from 'react-router-dom';
import Router from '@/router';
import 'core-js/stable';
import 'regenerator-runtime/runtime';

import Garfish from 'garfish';

Garfish.run({
    basename: '/',
    domGetter: '#subApp',
    apps: [
        {
            name: 'react',
            activeWhen: '/react',
            entry: 'http://localhost:3001', // html入口
            sandbox: false, // 如果是vite打包，关闭沙箱
        },
        {
            name: 'vue',
            activeWhen: '/vue',
            entry: 'http://localhost:3002', // html入口
            sandbox: false, // 如果是vite打包，关闭沙箱
        },
    ],
});

const root = createRoot(document.getElementById('root')!);
root.render(
    <StrictMode>
        <BrowserRouter>
            <Router />
        </BrowserRouter>
    </StrictMode>,
);
