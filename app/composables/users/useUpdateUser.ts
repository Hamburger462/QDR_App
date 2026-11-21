import type { FetchError } from "ofetch";
import type { UpdateUserRequest } from "~/shared/types/requests/userRequests";

// PUT /api/users/{id}, via $fetch. Fields you leave out are left unchanged by the API.
// Failures: 400 with an array of ValidationError (shared/types/eventRequests.ts) for invalid input,
// but an email that is already taken comes back as a bare 400 with an empty body.
export const useUpdateUser = () => {
    const { callWithTokenAuthorization } = useApi();

    const pending = ref<boolean>(false);
    const error = ref<FetchError | null>(null);

    // Resolves to true when the user was updated, false otherwise (see `error`).
    const updateUser = async (id: string, payload: UpdateUserRequest) => {
        pending.value = true;
        error.value = null;

        try {
            await callWithTokenAuthorization(`/api/users/${id}`, {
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

    return { updateUser, pending, error };
};