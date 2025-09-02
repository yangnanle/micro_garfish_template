import { createApp, type App as VueApp } from 'vue';
import { createRouter, createWebHistory } from 'vue-router';

import './style.css';
import App from './App.vue';
import routes from './router'; // 导入路由配置
import { createPinia } from 'pinia';
import { vueBridge, type optionsType } from '@garfish/bridge-vue-v3';

const pinia = createPinia();

// 判断是否被 Garfish 微前端接管
const inMicro = (window as any).__GARFISH__ === true;

// 创建带 basename 的路由函数
function createRouterWithBasename(basename: string = '/') {
    return createRouter({
        history: createWebHistory(basename),
        routes, // 使用导入的路由配置
    });
}

// 创建独立运行时的路由实例
const standaloneRouter = createRouterWithBasename();

// 导出 Garfish 需要的 provider
export const provider = vueBridge({
    rootComponent: App,

    // 处理 Vue 实例
    handleInstance: (vueInstance: VueApp, opts: optionsType) => {
        const router = createRouterWithBasename(opts.basename);
        vueInstance.use(router);
        vueInstance.use(pinia);
    },
});

// 独立运行逻辑（非Garfish环境）
if (!inMicro) {
    createApp(App).use(standaloneRouter).use(pinia).mount('#app');
}
