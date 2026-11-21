import type { MaybeRefOrGetter } from "vue";
import type { FetchError } from "ofetch";
import type { Event } from "~/shared/types/event";
import type { DataPage } from "~/shared/types/pages";
import { setWithTokenAuthorization } from "~/composables/useApi";

// GET /api/events, first page, via useFetch.
// Runs on the server during SSR and hydrates in the browser, so there is no second request.
export const useFetchEvents = () =>
    setWithTokenAuthorization<DataPage<Event>>("/api/events", {
        method: "GET",
    });

// GET /api/events?cursorId=..., further pages, via $fetch.
// Pass in the `data` returned by useFetchEvents(). It seeds the list, and re-seeds it
// whenever that data changes (for example after refresh()).
export const useEventFeed = (firstPage: MaybeRefOrGetter<DataPage<Event> | null | undefined>) => {
    const { callWithTokenAuthorization } = useApi();

    const events = ref<Event[]>([]);
    const hasMore = ref<boolean>(false);
    const pending = ref<boolean>(false);
    const error = ref<FetchError | null>(null);

    watch(() => toValue(firstPage), (page) => {
        // The API returns a bare [] (no items / hasMore) when there are no events, hence the fallbacks.
        events.value = page?.items ?? [];
        hasMore.value = page?.hasMore ?? false;
    }, { immediate: true });

    const loadMore = async () => {
        // The server's cursor is the id of the last event you already have.
        const cursorId = events.value.at(-1)?.id;
        if (!cursorId || !hasMore.value || pending.value) return;

        pending.value = true;
        error.value = null;

        try {
            const page = await callWithTokenAuthorization<DataPage<Event>>("/api/events", {
                method: "GET",
                query: { cursorId },
            });

            events.value.push(...(page.items ?? []));
            hasMore.value = page.hasMore ?? false;
        } catch (e) {
            error.value = e as FetchError;
        } finally {
            pending.value = false;
        }
    };

    return { events, hasMore, pending, error, loadMore };
};