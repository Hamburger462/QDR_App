import type { Ref } from "vue";
import type { FetchError } from "ofetch";
import type { DataPage } from "~/shared/types/pages";

// Cursor pagination for any endpoint that answers with { items, cursorId, hasMore }.
// loadMore() also loads the first page: until the first response there is no cursor, so none is sent.
export const useCursorFeed = <T>(url: string, pageSize = 20) => {
    const { callWithTokenAuthorization } = useApi();

    const items = ref<T[]>([]) as Ref<T[]>;
    const cursorId = ref<string | undefined>(undefined);
    const hasMore = ref<boolean>(true);
    const pending = ref<boolean>(false);
    const error = ref<FetchError | null>(null);

    const loadMore = async () => {
        if (pending.value || !hasMore.value) return;

        pending.value = true;
        error.value = null;

        try {
            const page = await callWithTokenAuthorization<DataPage<T>>(url, {
                method: "GET",
                query: { cursorId: cursorId.value, size: pageSize },
            });

            // The API returns a bare [] (no items / hasMore) when there is nothing to show, hence the fallbacks.
            items.value.push(...(page.items ?? []));
            cursorId.value = page.cursorId;
            hasMore.value = page.hasMore ?? false;
        } catch (e) {
            error.value = e as FetchError;
        } finally {
            pending.value = false;
        }
    };

    return { items, hasMore, pending, error, loadMore };
};