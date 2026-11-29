<script setup lang="ts">
const { user } = useUsers();

// Changing the key remounts the feed, so it loads the newest events again after one is created
const feedKey = ref(0);
</script>

<template>
    <div class="mx-auto w-full max-w-6xl px-4 py-8 sm:py-12">
        <MainIntro>
            <MainEventCreateModal v-if="user" @created="feedKey++" />
        </MainIntro>

        <div class="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
            <MainEventFeed :key="feedKey" />

            <!-- Only from lg up: the feed never ends, so anything placed under it on a narrow screen could not be reached -->
            <MainSidebar class=" self-start lg:sticky lg:top-24 lg:block" />
        </div>
    </div>
</template>