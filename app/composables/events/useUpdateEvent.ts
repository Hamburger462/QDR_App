import type { FetchError } from "ofetch";
import type { UpdateEventRequest } from "~/shared/types/requests/eventRequests";

// PUT /api/events/{id}, via $fetch. Fields you leave out are left unchanged by the API.
export const useUpdateEvent = () => {
    const { callWithTokenAuthorization } = useApi();

    const pending = ref<boolean>(false);
    const error = ref<FetchError | null>(null);

    // Resolves to true when the event was updated, false otherwise (see `error`).
    const updateEvent = async (id: string, payload: UpdateEventRequest) => {
        pending.value = true;
        error.value = null;

        try {
            await callWithTokenAuthorization(`/api/events/${id}`, {
                method: "PUT",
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

    return { updateEvent, pending, error };
};