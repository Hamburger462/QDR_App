import type { FetchError } from "ofetch";
import type { UserOrg } from "~/shared/types/userOrg";

// Positions that may create events. Mirrors OrganizationPositionService on the server,
// so update it there and here together.
export const canCreateEvents = (org: UserOrg) => ["Owner", "Admin", "Organizer"].includes(org.position);

// GET /api/orgs/me, via $fetch: the logged-in user's organizations with their position in each.
export const useMyOrgs = () => {
    const { callWithTokenAuthorization } = useApi();

    const orgs = ref<UserOrg[]>([]);
    const pending = ref<boolean>(false);
    const error = ref<FetchError | null>(null);

    const load = async () => {
        pending.value = true;
        error.value = null;

        try {
            orgs.value = await callWithTokenAuthorization<UserOrg[]>("/api/orgs/me", {
                method: "GET",
            });
        } catch (e) {
            error.value = e as FetchError;
        } finally {
            pending.value = false;
        }
    };

    return { orgs, pending, error, load };
};