<script setup lang="ts">
const route = useRoute();

const { data: event, error } = await useFetchEvent(() => route.params.id as string);

useHead({ title: () => event.value?.name ?? "Event" });
</script>

<template>
    <div class="mx-auto w-full max-w-2xl px-4 py-8 sm:py-12">
        <NuxtLink
            to="/"
            class="mb-4 inline-block text-sm text-primary-hover hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
            Back to events
        </NuxtLink>

        <MainEventDetails v-if="event" :event="event" />

        <div v-else role="alert" class="rounded-lg border border-border bg-surface px-5 py-6">
            <template v-if="error?.statusCode === 404">
                <p class="font-medium text-text">We couldn’t find this event.</p>
                <p class="mt-1 text-sm text-muted">
                    It may have been removed, or it may only be visible to members of its organization.
                </p>
            </template>
            <template v-else>
                <p class="font-medium text-text">Couldn’t load this event.</p>
                <p class="mt-1 text-sm text-muted">Reload the page to try again.</p>
            </template>
        </div>
    </div>
</template>