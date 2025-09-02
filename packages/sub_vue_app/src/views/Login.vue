<template>
    <div>
        子应用 vue login
        {{ exampleStore.count }}
        <button @click="exampleStore.increment">Increment</button>
    </div>
</template>

<script setup lang="ts">
import { useExampleStore } from '@/pinia/example';

const exampleStore = useExampleStore();
</script>

<style scoped></style>
