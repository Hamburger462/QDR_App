<script setup lang="ts">
const { user } = useUsers();
</script>

<template>
    <section class="flex flex-wrap items-center justify-between gap-6 rounded-lg bg-primary-light px-6 py-8 sm:px-10 sm:py-10">
        <div class="max-w-xl">
            <h1 class="text-3xl font-bold tracking-tight text-text sm:text-4xl">Events</h1>
            <p class="mt-2 text-base text-text">Find what organizations are hosting, or host your own.</p>
        </div>

        <div class="flex flex-wrap items-center gap-3">
            <slot />
            <AppButton v-if="!user" to="/auth/login/" variant="primary">Login / Register</AppButton>
            <AppButton to="/organizations">Browse organizations</AppButton>
        </div>
    </section>
</template>