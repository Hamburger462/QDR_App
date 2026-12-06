<script setup lang="ts">
// The tinted band at the top of a page: the page's heading, one line about it, and room for actions
defineProps<{
    title: string;
    description: string;
}>();
</script>

<template>
    <section class="flex flex-wrap items-center justify-between gap-6 rounded-lg bg-primary-light px-6 py-8 sm:px-10 sm:py-10">
        <div class="max-w-xl">
            <h1 class="text-3xl font-bold tracking-tight text-text sm:text-4xl">{{ title }}</h1>
            <p class="mt-2 text-base text-text">{{ description }}</p>
        </div>

        <div class="flex flex-wrap items-center gap-3">
            <slot />
        </div>
    </section>
</template>