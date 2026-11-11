import type { AuthToken } from "~/shared/types/auth";

export const useJWT = () => {
    const token = useCookie<AuthToken | null>("jwt", {
        default: () => null,
    });
    const readToken = () => {
        return computed(() => token.value?.token).value;
    };

    const setToken = (data: AuthToken | null) => {
        token.value = data;
    }
    return { readToken, setToken};
}