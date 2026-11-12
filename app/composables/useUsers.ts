import type { User } from "~/shared/types/user"

export const useUsers = () => {
    const { token, setToken, callWithTokenAuthorization } = useJWT();
    const user = useState<User | null>("current-user");

    const setMe = async () => {
        console.log("Setting user");
        if(user.value != null) return; // Avoid calling the server when the token is already stored in a state

        console.log(token);
        const data = await callWithTokenAuthorization<User>("/api/users/me", {
            method: "GET"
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