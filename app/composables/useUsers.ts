import type { User } from "~/shared/types/user"

export const useUsers = () => {
    const { apiUrl } = useRuntimeConfig().public;
    const { readToken } = useJWT();
    const user = useState<User | undefined>("current-user");

    const getMe = async () => {
        const {data, error, status} = await useFetch<User>(`${apiUrl}/api/users/me`, {
            headers: {
                "Authorization": `Bearer ${readToken().value}`
            }
        });
        console.log(readToken().value)
        user.value = data.value;
    }

    return {user, getMe};
}