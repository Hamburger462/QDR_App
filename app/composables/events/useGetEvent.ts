import type { MaybeRefOrGetter } from "vue";
import type { FetchError } from "ofetch";
import type { Event } from "~/shared/types/event";
import { setWithTokenAuthorization } from "~/composables/useApi";

// GET /api/events/{id}, via useFetch, for a detail page. Refetches when the id changes.
export const useFetchEvent = (id: MaybeRefOrGetter<string>) =>
    setWithTokenAuthorization<Event>(() => `/api/events/${toValue(id)}`, {
        method: "GET",
    });

// GET /api/events/{id}, via $fetch, for loading an event on demand (drawer, modal, after an edit).
export const useLoadEvent = () => {
    const { callWithTokenAuthorization } = useApi();

    const event = ref<Event | null>(null);
    const pending = ref<boolean>(false);
    const error = ref<FetchError | null>(null);

    const loadEvent = async (id: string) => {
        pending.value = true;
        error.value = null;

        try {
            event.value = await callWithTokenAuthorization<Event>(`/api/events/${id}`, {
                method: "GET",
            });
        } catch (e) {
            error.value = e as FetchError;
            event.value = null;
        } finally {
            pending.value = false;
        }

        return event.value;
    };

    return { event, pending, error, loadEvent };
};