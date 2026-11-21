import type { MaybeRefOrGetter } from "vue";
import type { FetchError } from "ofetch";
import type { Org } from "~/shared/types/org";
import type { DataPage } from "~/shared/types/pages";
import { setWithTokenAuthorization } from "~/composables/useApi";

// GET /api/orgs, first page, via useFetch.
// Runs on the server during SSR and hydrates in the browser, so there is no second request.
export const useFetchOrgs = () =>
    setWithTokenAuthorization<DataPage<Org>>("/api/orgs", {
        method: "GET",
    });

// GET /api/orgs?cursorId=..., further pages, via $fetch.
// Pass in the `data` returned by useFetchOrgs(). It seeds the list, and re-seeds it
// whenever that data changes (for example after refresh()).
export const useOrgFeed = (firstPage: MaybeRefOrGetter<DataPage<Org> | null | undefined>) => {
    const { callWithTokenAuthorization } = useApi();

    const orgs = ref<Org[]>([]);
    const hasMore = ref<boolean>(false);
    const pending = ref<boolean>(false);
    const error = ref<FetchError | null>(null);

    watch(() => toValue(firstPage), (page) => {
        // The API returns a bare [] (no items / hasMore) when there are no organizations, hence the fallbacks.
        orgs.value = page?.items ?? [];
        hasMore.value = page?.hasMore ?? false;
    }, { immediate: true });

    const loadMore = async () => {
        // The server's cursor is the id of the last organization you already have.
        const cursorId = orgs.value.at(-1)?.id;
        if (!cursorId || !hasMore.value || pending.value) return;

        pending.value = true;
        error.value = null;

        try {
            const page = await callWithTokenAuthorization<DataPage<Org>>("/api/orgs", {
                method: "GET",
                query: { cursorId },
            });

            orgs.value.push(...(page.items ?? []));
            hasMore.value = page.hasMore ?? false;
        } catch (e) {
            error.value = e as FetchError;
        } finally {
            pending.value = false;
        }
    };

    return { orgs, hasMore, pending, error, loadMore };
};