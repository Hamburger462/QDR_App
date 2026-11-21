import type { MaybeRefOrGetter } from "vue";
import type { FetchError } from "ofetch";
import type { User } from "~/shared/types/user";
import { setWithTokenAuthorization } from "~/composables/useApi";

// GET /api/users/{id}, via useFetch, for a profile page. Refetches when the id changes.
export const useFetchUser = (id: MaybeRefOrGetter<string>) =>
    setWithTokenAuthorization<User>(() => `/api/users/${toValue(id)}`, {
        method: "GET",
    });

// GET /api/users/{id}, via $fetch, for loading a user on demand (drawer, modal, after an edit).
// For the logged-in user, use setMe() from useUsers() instead (GET /api/users/me).
export const useLoadUser = () => {
    const { callWithTokenAuthorization } = useApi();

    const user = ref<User | null>(null);
    const pending = ref<boolean>(false);
    const error = ref<FetchError | null>(null);

    const loadUser = async (id: string) => {
        pending.value = true;
        error.value = null;

        try {
            user.value = await callWithTokenAuthorization<User>(`/api/users/${id}`, {
                method: "GET",
            });
        } catch (e) {
            error.value = e as FetchError;
            user.value = null;
        } finally {
            pending.value = false;
        }

        return user.value;
    };

    return { user, pending, error, loadUser };
};