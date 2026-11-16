import type { Org } from "~/shared/types/org";
import type { DataPage } from "~/shared/types/pages";

export const useOrgs = () => {
    const { callWithTokenAuthorization } = useApi();

    const orgs = useState<DataPage<Org>>("orgs");

    const setAllOrgs = async () => {
        const data = await callWithTokenAuthorization<DataPage<Org>>("/api/orgs", {
            method: "GET",
        });

        orgs.value = data;
    };

    return { orgs, setAllOrgs };
};
