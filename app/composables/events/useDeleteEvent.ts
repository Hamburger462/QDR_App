import type { FetchError } from "ofetch";

// DELETE /api/events/{id}, via $fetch.
export const useDeleteEvent = () => {
    const { callWithTokenAuthorization } = useApi();

    const pending = ref<boolean>(false);
    const error = ref<FetchError | null>(null);

    // Resolves to true when the event was deleted, false otherwise (see `error`).
    const deleteEvent = async (id: string) => {
        pending.value = true;
        error.value = null;

        try {
            await callWithTokenAuthorization(`/api/events/${id}`, {
                method: "DELETE",
            });
            return true;
        } catch (e) {
            error.value = e as FetchError;
            return false;
        } finally {
            pending.value = false;
        }
    };

    return { deleteEvent, pending, error };
};