import type { FetchError } from "ofetch";
import type { CreateOrgRequest } from "~/shared/types/requests/orgRequests";

// POST /api/orgs, via $fetch: it's triggered by a user action, not by rendering a page.
// On a 400 caused by validation, error.value.data is an array of ValidationError
// (the type lives in shared/types/eventRequests.ts).
export const useCreateOrg = () => {
    const { callWithTokenAuthorization } = useApi();

    const pending = ref<boolean>(false);
    const error = ref<FetchError | null>(null);

    // Resolves to true when the organization was created, false otherwise (see `error`).
    // The API answers with an empty 200, so the new organization is not returned.
    const createOrg = async (payload: CreateOrgRequest) => {
        pending.value = true;
        error.value = null;

        try {
            await callWithTokenAuthorization("/api/orgs", {
                method: "POST",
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

    return { createOrg, pending, error };
};