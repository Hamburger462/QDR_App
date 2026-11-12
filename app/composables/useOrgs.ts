import type { Org } from "~/shared/types/org";

export const useOrgs = () => {
    // const user = useState("current-user");
    const { callWithTokenAuthorization } = useJWT();

    const getAllOrgs = async () => {
        const data = await callWithTokenAuthorization<Org[]>("/api/orgs", {
            method: "GET",
        });

        return data;
    };

    return { getAllOrgs };
};
