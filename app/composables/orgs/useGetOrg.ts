import type { MaybeRefOrGetter } from "vue";
import type { FetchError } from "ofetch";
import type { Org } from "~/shared/types/org";
import { setWithTokenAuthorization } from "~/composables/useApi";

// GET /api/orgs/{id}, via useFetch, for a detail page. Refetches when the id changes.
export const useFetchOrg = (id: MaybeRefOrGetter<string>) =>
    setWithTokenAuthorization<Org>(() => `/api/orgs/${toValue(id)}`, {
        method: "GET",
    });

// GET /api/orgs/{id}, via $fetch, for loading an organization on demand (drawer, modal, after an edit).
export const useLoadOrg = () => {
    const { callWithTokenAuthorization } = useApi();

    const org = ref<Org | null>(null);
    const pending = ref<boolean>(false);
    const error = ref<FetchError | null>(null);

    const loadOrg = async (id: string) => {
        pending.value = true;
        error.value = null;

        try {
            org.value = await callWithTokenAuthorization<Org>(`/api/orgs/${id}`, {
                method: "GET",
            });
        } catch (e) {
            error.value = e as FetchError;
            org.value = null;
        } finally {
            pending.value = false;
        }

        return org.value;
    };

    return { org, pending, error, loadOrg };
};