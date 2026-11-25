<script setup lang="ts">
const { user } = useUsers();

// Changing the key remounts the feed, so it loads the newest events again after one is created
const feedKey = ref(0);
</script>

<template>
    <div class="mx-auto w-full max-w-2xl px-4 py-8 sm:py-12">
        <div v-if="user" class="mb-4 flex justify-end">
            <MainEventCreateModal @created="feedKey++" />
        </div>

        <MainEventFeed :key="feedKey" />
    </div>
</template>