import type { FetchError } from "ofetch";

// DELETE /api/orgs/{id}, via $fetch. 401 means the caller isn't logged in.
export const useDeleteOrg = () => {
    const { callWithTokenAuthorization } = useApi();

    const pending = ref<boolean>(false);
    const error = ref<FetchError | null>(null);

    // Resolves to true when the organization was deleted, false otherwise (see `error`).
    const deleteOrg = async (id: string) => {
        pending.value = true;
        error.value = null;

        try {
            await callWithTokenAuthorization(`/api/orgs/${id}`, {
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

    return { deleteOrg, pending, error };
};