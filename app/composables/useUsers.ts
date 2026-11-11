import type { AuthToken } from "~/shared/types/auth";
import type { User } from "~/shared/types/user"

export const useUsers = () => {
    const { apiUrl } = useRuntimeConfig().public;
    const { readToken, setToken } = useJWT();
    const user = useState<User | null>("current-user");

    const setMe = async (token?: AuthToken) => {
        console.log("Setting user");
        if(user.value != null) return; // Avoid calling the server when the token is already stored in a state

        const data = await $fetch<User>(`${apiUrl}/api/users/me`, {
            headers: {
                "Authorization": `Bearer ${token?.token ?? readToken()}`
            }
        });
        console.log("User has been set");
        user.value = data ?? null;
    }

    const logoutMe = () => {
        user.value = null;
        setToken(null);
    }

    return {user, setMe, logoutMe};
}