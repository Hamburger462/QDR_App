import type { Org } from "~/shared/types/org";
import type { DataPage } from "~/shared/types/pages";

// export const useOrgs = () => {
//     const { setWithTokenAuthorization } = useApi();

//     const orgs = useState<DataPage<Org>>("orgs");

//     const setAllOrgs = async () => {
//         const { data, pending } = await setWithTokenAuthorization<
//             DataPage<Org>
//         >("/api/orgs", {
//             method: "GET",
//         });

//         if(!data.value) return;

//         orgs.value = data.value;

//     };

//     return { orgs, setAllOrgs };
// };
