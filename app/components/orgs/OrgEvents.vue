<script setup lang="ts">
import type { Event } from "~/shared/types/event";

const props = defineProps<{ organizationId: string }>();

// The URL is read once, so give this component a :key of the organization id to start over when it changes.
// The API returns the public events, plus the members-only ones when the user belongs to the organization.
const { items: events, hasMore, pending, error, loadMore } = useCursorFeed<Event>(
    `/api/events/organization/${props.organizationId}`,
    20,
);

// First 20 events. InfiniteScroll asks for the next 20 as the list is scrolled.
onMounted(loadMore);

const status = computed(() => {
    if (error.value) return "error";
    if (pending.value || (hasMore.value && events.value.length === 0)) return "loading";
    if (!hasMore.value && events.value.length === 0) return "empty";
    return "idle";
});
</script>

<template>
    <div :aria-busy="pending">
        <InfiniteScroll :can-load="hasMore && !pending && !error" @load="loadMore">
            <ul v-if="events.length" class="grid gap-4">
                <li v-for="event in events" :key="event.id">
                    <EventCard :event="event" />
                </li>
            </ul>
        </InfiniteScroll>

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

        <p v-else-if="status === 'empty'" class="text-sm text-muted">
            This organization hasn’t posted any events yet.
        </p>
    </div>
</template>