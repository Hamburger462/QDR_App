import type { FetchError } from "ofetch";
import type { CreateEventRequest } from "~/shared/types/requests/eventRequests";

// POST /api/events, via $fetch: it's triggered by a user action, not by rendering a page.
// On a 400 caused by validation, error.value.data is an array of ValidationError.
export const useCreateEvent = () => {
    const { callWithTokenAuthorization } = useApi();

    const pending = ref<boolean>(false);
    const error = ref<FetchError | null>(null);

    // Resolves to true when the event was created, false otherwise (see `error`).
    const createEvent = async (payload: CreateEventRequest) => {
        pending.value = true;
        error.value = null;

        try {
            await callWithTokenAuthorization("/api/events", {
                method: "POST",
                body: payload,
            });
            return true;
        } catch (e) {
            error.value = e as FetchError;
            return false;
        } finally {
            pending.value = false;
        }
    };

    return { createEvent, pending, error };
};