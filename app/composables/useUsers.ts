import type { User } from "~/shared/types/user"

export const useUsers = () => {
    const { setToken } = useJWT();
    const { callWithTokenAuthorization} = useApi();
    const user = useState<User | null>("current-user");

    const setMe = async () => {
        if(user.value != null) return; // Avoid calling the server when the token is already stored in a state

        const data = await callWithTokenAuthorization<User>("/api/users/me", {
            method: "GET"
        });
        user.value = data ?? null;
    }

    const logoutMe = () => {
        user.value = null;
        setToken(null);
    }

    return {user, setMe, logoutMe};
}