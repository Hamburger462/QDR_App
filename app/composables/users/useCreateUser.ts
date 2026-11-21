import type { FetchError } from "ofetch";
import type { User } from "~/shared/types/user";
import type { CreateUserRequest } from "~/shared/types/requests/userRequests";

// POST /api/users, via $fetch. Admin only: 401 when not logged in, 403 when not an Admin.
// Failures: 400 with an array of ValidationError (shared/types/eventRequests.ts),
// 409 with the plain-text body "Email already in use.".
// For self-service sign-up use the register call instead, not this one.
export const useCreateUser = () => {
    const { callWithTokenAuthorization } = useApi();

    const pending = ref<boolean>(false);
    const error = ref<FetchError | null>(null);

    // Resolves to the created user, or null when it failed (see `error`).
    const createUser = async (payload: CreateUserRequest) => {
        pending.value = true;
        error.value = null;

        try {
            return await callWithTokenAuthorization<User>("/api/users", {
                method: "POST",
                body: payload,
            });
        } catch (e) {
            error.value = e as FetchError;
            return null;
        } finally {
            pending.value = false;
        }
    };

    return { createUser, pending, error };
};