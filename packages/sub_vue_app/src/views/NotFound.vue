<template>
    <div class="not-found">
        <h1>404</h1>
        <p>页面未找到</p>
        <RouterLink to="/" class="back-home">返回首页</RouterLink>
    </div>
</template>

<script setup lang="ts"></script>

<style scoped lang="less">
.not-found {
    text-align: center;
    padding-top: 10vh;
    font-family: 'Arial', sans-serif;

    h1 {
        font-size: 48px;
        margin: 0;
        color: #ff4d4f;
    }

    p {
        font-size: 16px;
        margin: 16px 0;
    }

    .back-home {
        display: inline-block;
        background-color: #00967a;
        padding: 8px 12px;
        color: #fff;
        text-decoration: none;
        border-radius: 4px;
        transition: background-color 0.3s;
    }

    .back-home:hover {
        background-color: #00967a99;
    }
}
</style>
