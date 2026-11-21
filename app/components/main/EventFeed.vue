<script setup lang="ts">
import type { Event } from "~/shared/types/event";

const { items: events, hasMore, pending, error, loadMore } = useCursorFeed<Event>("/api/events", 20);

// First 20 events. InfiniteScroll asks for the next 20 as the list is scrolled.
onMounted(loadMore);

const status = computed(() => {
    if (error.value) return "error";
    if (pending.value || (hasMore.value && events.value.length === 0)) return "loading";
    if (!hasMore.value) return events.value.length === 0 ? "empty" : "end";
    return "idle";
});
</script>

<template>
    <section aria-label="Events" :aria-busy="pending" class="rounded-lg border border-text/60 p-4">
        <MainInfiniteScroll :can-load="hasMore && !pending && !error" @load="loadMore">
            <ul v-if="events.length" class="grid gap-4">
                <li v-for="event in events" :key="event.id">
                    <MainEventCard :event="event" />
                </li>
            </ul>
        </MainInfiniteScroll>

        <p v-if="status === 'loading'" role="status" class="mt-6 text-center text-sm text-muted">
            Loading events…
        </p>

        <div
            v-else-if="status === 'error'"
            role="alert"
            class="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-md bg-danger-light px-4 py-3 text-sm text-text"
        >
            <p>Couldn’t load events.</p>
            <AppButton @click="loadMore">Try again</AppButton>
        </div>

        <p v-else-if="status === 'empty'" class="mt-6 text-center text-sm text-muted">No events yet.</p>

        <p v-else-if="status === 'end'" class="mt-6 text-center text-sm text-muted">
            You’ve reached the end.
        </p>
    </section>
</template>