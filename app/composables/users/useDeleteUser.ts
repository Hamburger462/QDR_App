import type { FetchError } from "ofetch";

// DELETE /api/users/{id}, via $fetch.
// Deleting your own account also clears the session (token and current-user state).
export const useDeleteUser = () => {
    const { callWithTokenAuthorization } = useApi();
    const { user, logoutMe } = useUsers();

    const pending = ref<boolean>(false);
    const error = ref<FetchError | null>(null);

    // Resolves to true when the user was deleted, false otherwise (see `error`).
    const deleteUser = async (id: string) => {
        pending.value = true;
        error.value = null;

        try {
            await callWithTokenAuthorization(`/api/users/${id}`, {
                method: "DELETE",
            });

            if (user.value?.id === id) logoutMe();

            return true;
        } catch (e) {
            error.value = e as FetchError;
            return false;
        } finally {
            pending.value = false;
        }
    };

    return { deleteUser, pending, error };
};