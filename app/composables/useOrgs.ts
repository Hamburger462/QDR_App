import type { Org } from "~/shared/types/org";
import type { DataPage } from "~/shared/types/pages";

export const useOrgs = () => {
    // const user = useState("current-user");
    const { callWithTokenAuthorization } = useJWT();

    const getAllOrgs = async () => {
        const data = await callWithTokenAuthorization<DataPage<Org>>("/api/orgs", {
            method: "GET",
        });

        return data;
    };

    return { getAllOrgs };
};
