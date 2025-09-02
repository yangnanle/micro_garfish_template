import ReactDOM from 'react-dom/client';
import App from './App';
import { BrowserRouter } from 'react-router-dom';

// 判断是否被 Garfish 微前端接管
const inMicro = (window as any).__GARFISH__ === true;

// 如果是独立运行，挂载 App
if (!inMicro) {
    ReactDOM.createRoot(document.getElementById('root')!).render(
        <BrowserRouter basename="/">
            <App />
        </BrowserRouter>,
    );
}

// 确保 provider 被执行（Vite dev 模式）
import './provider';
