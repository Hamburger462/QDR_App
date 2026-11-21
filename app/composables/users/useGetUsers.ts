import type { MaybeRefOrGetter } from "vue";
import type { FetchError } from "ofetch";
import type { User } from "~/shared/types/user";
import type { DataPage } from "~/shared/types/pages";
import { setWithTokenAuthorization } from "~/composables/useApi";

// GET /api/users, first page, via useFetch.
// Runs on the server during SSR and hydrates in the browser, so there is no second request.
export const useFetchUsers = () =>
    setWithTokenAuthorization<DataPage<User>>("/api/users", {
        method: "GET",
    });

// GET /api/users?cursorId=..., further pages, via $fetch.
// Pass in the `data` returned by useFetchUsers(). It seeds the list, and re-seeds it
// whenever that data changes (for example after refresh()).
export const useUserFeed = (firstPage: MaybeRefOrGetter<DataPage<User> | null | undefined>) => {
    const { callWithTokenAuthorization } = useApi();

    const users = ref<User[]>([]);
    const hasMore = ref<boolean>(false);
    const pending = ref<boolean>(false);
    const error = ref<FetchError | null>(null);

    watch(() => toValue(firstPage), (page) => {
        // The API returns a bare [] (no items / hasMore) when there are no users, hence the fallbacks.
        users.value = page?.items ?? [];
        hasMore.value = page?.hasMore ?? false;
    }, { immediate: true });

    const loadMore = async () => {
        // The cursor is the id of the last user you already have.
        const cursorId = users.value.at(-1)?.id;
        if (!cursorId || !hasMore.value || pending.value) return;

        pending.value = true;
        error.value = null;

        try {
            const page = await callWithTokenAuthorization<DataPage<User>>("/api/users", {
                method: "GET",
                query: { cursorId },
            });

            users.value.push(...(page.items ?? []));
            hasMore.value = page.hasMore ?? false;
        } catch (e) {
            error.value = e as FetchError;
        } finally {
            pending.value = false;
        }
    };

    return { users, hasMore, pending, error, loadMore };
};