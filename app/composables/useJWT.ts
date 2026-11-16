import type { AuthToken } from "~/shared/types/auth";

export const useJWT = () => {
    const token = useCookie<AuthToken | null>("jwt", {
        default: () => null,
    });

    const setToken = (data: AuthToken | null) => {
        token.value = data;
    };
    return { token, setToken };
};
