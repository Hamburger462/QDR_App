import type { FetchError } from "ofetch";
import type { UpdateOrgRequest } from "~/shared/types/requests/orgRequests";

// PUT /api/orgs/{id}, via $fetch. Fields you leave out are left unchanged by the API.
// 401 means the caller isn't logged in.
export const useUpdateOrg = () => {
    const { callWithTokenAuthorization } = useApi();

    const pending = ref<boolean>(false);
    const error = ref<FetchError | null>(null);

    // Resolves to true when the organization was updated, false otherwise (see `error`).
    const updateOrg = async (id: string, payload: UpdateOrgRequest) => {
        pending.value = true;
        error.value = null;

        try {
            await callWithTokenAuthorization(`/api/orgs/${id}`, {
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

    return { updateOrg, pending, error };
};