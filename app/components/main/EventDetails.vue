<script setup lang="ts">
import type { Event } from "~/shared/types/event";

const props = defineProps<{ event: Event }>();

const when = computed(() =>
    new Date(props.event.date).toLocaleString(undefined, { dateStyle: "full", timeStyle: "short" }),
);
const posted = computed(() =>
    new Date(props.event.createdAt).toLocaleDateString(undefined, { dateStyle: "medium" }),
);
</script>

<template>
    <article class="overflow-hidden rounded-lg border border-text/60">
        <header class="flex gap-4 bg-surface px-5 py-5">
            <MainEventDateTile :date="event.date" size="lg" />

            <div class="min-w-0 flex-1 wrap-break-words">
                <h1 class="text-2xl font-bold leading-tight tracking-tight text-text">{{ event.name }}</h1>
                <p class="mt-1 text-sm font-medium text-text">{{ when }}</p>
                <p class="text-sm text-muted">{{ event.location }}</p>
            </div>
        </header>

        <div class="px-5 py-5">
            <p v-if="event.description" class="max-w-prose whitespace-pre-line text-base leading-relaxed text-text">
                {{ event.description }}
            </p>
            <p v-else class="text-sm text-muted">No description provided.</p>
        </div>

        <footer v-if="event.createdAt" class="border-t border-border px-5 py-3 text-sm text-muted">
            Posted {{ posted }}
        </footer>
    </article>
</template>