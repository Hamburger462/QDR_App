<script setup lang="ts">
import type { Event } from "~/shared/types/event";

const props = defineProps<{ event: Event }>();

const date = computed(() => new Date(props.event.date));
const day = computed(() => date.value.getDate());
const month = computed(() => date.value.toLocaleDateString(undefined, { month: "short" }));
const when = computed(() =>
    date.value.toLocaleString(undefined, { weekday: "long", hour: "numeric", minute: "2-digit" }),
);
</script>

<template>
    <article class="flex gap-4 rounded-lg border border-border bg-background p-4">
        <time
            class="flex h-16 w-14 shrink-0 flex-col items-center justify-center rounded-md bg-primary-light text-primary-hover"
        >
            <span class="text-2xl font-bold leading-none">{{ day }}</span>
            <span class="mt-1 text-sm font-medium leading-none">{{ month }}</span>
        </time>

        <div class="min-w-0 flex-1 wrap-break-words">
            <h3 class="text-lg font-semibold leading-snug text-text">{{ event.name }}</h3>
            <p class="mt-0.5 text-sm text-text">{{ when }}</p>
            <p class="text-sm text-muted">{{ event.location }}</p>
            <p v-if="event.description" class="mt-2 line-clamp-3 text-sm text-text">
                {{ event.description }}
            </p>
        </div>
    </article>
</template>