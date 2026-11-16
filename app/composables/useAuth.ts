import type { AuthToken, Login, Register } from "~/shared/types/auth";

export const useAuth = () => {
    const router = useRouter();

    const { apiUrl } = useRuntimeConfig().public;
    const { setToken } = useJWT();

    const { setMe } = useUsers();

    const pending = ref<boolean>(false);
    const useRegister = async (data: Register) => {
        pending.value = true;
        try {
            const response = await $fetch<AuthToken>(
                `${apiUrl}/api/auth/register`,
                {
                    method: "POST",
                    body: data,
                },
            );

            setToken(response);
            await setMe();

            router.push("/");
        } catch (err) {
            console.error(err);
        } finally {
            pending.value = false;
        }
    };

    const useLogin = async (data: Login) => {
        pending.value = true;
        try {
            const response = await $fetch<AuthToken>(
                `${apiUrl}/api/auth/login`,
                {
                    method: "POST",
                    body: data,
                },
            );

            setToken(response);
            await setMe();

            router.push("/");
        } catch (err) {
            console.error(err);
        } finally {
            pending.value = false;
        }
    };

    return { useRegister, useLogin, pending };
};
