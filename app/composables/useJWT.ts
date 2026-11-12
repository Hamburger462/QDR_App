import type { AuthToken } from "~/shared/types/auth";

export const useJWT = () => {
    const { apiUrl } = useRuntimeConfig().public;

    const token = useCookie<AuthToken | null>("jwt", {
        default: () => null,
    });

    const setToken = (data: AuthToken | null) => {
        token.value = data;
    };

    const callWithTokenAuthorization = $fetch.create({
        baseURL: apiUrl,
        onRequest({ options }) {
            console.log("Request environment:", {
                server: import.meta.server,
                client: import.meta.client,
            });

            if (token) {
                ((options.headers = new Headers(options.headers)),
                    options.headers.set(
                        "Authorization",
                        `Bearer ${token.value?.token}`,
                    ));
            }
        },
    });
    return { token, setToken, callWithTokenAuthorization };
};
