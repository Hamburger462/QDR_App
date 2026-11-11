import type { AuthToken, Login, Register } from "~/shared/types/auth";

export const useAuth = () => {
    const router = useRouter();

    const { apiUrl } = useRuntimeConfig().public;
    const { setToken } = useJWT();

    const { setMe } = useUsers();

    const loading = ref<boolean>(false);
    const useRegister = async (data: Register): Promise<void> => {
        console.log("Call made");
        loading.value = true;
        const response = await $fetch<AuthToken>(`${apiUrl}/api/auth/register`, {
            method: "POST",
            body: data
        });
        loading.value = false;
        console.log("Call ended");

        setMe(response);
        setToken(response);
        
        router.push("/");
    }

    const useLogin = async (data: Login): Promise<void> => {
        console.log("Call made");
        loading.value = true;
        const response = await $fetch<AuthToken>(`${apiUrl}/api/auth/login`, {
            method: "POST",
            body: data
        });
        loading.value = false;
        console.log("Call ended");
        
        setMe(response);
        setToken(response);

        router.push("/");
    }

    return {useRegister, useLogin, loading};
}