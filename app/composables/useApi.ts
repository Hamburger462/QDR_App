import type { AuthToken } from "~/shared/types/auth";

export const useApi = () => {
    const { apiUrl } = useRuntimeConfig().public;
    const { token } = useJWT();
    const callWithTokenAuthorization = $fetch.create({
        baseURL: apiUrl,
        onRequest({ options }) {
            // console.log("Request environment:", {
            //     server: import.meta.server,
            //     client: import.meta.client,
            // });

            if (token.value) {
                ((options.headers = new Headers(options.headers)),
                    options.headers.set(
                        "Authorization",
                        `Bearer ${token.value.token}`,
                    ));
            }
        },
    });

    return {callWithTokenAuthorization};
};

export const setWithTokenAuthorization = createUseFetch(() => {
    const {apiUrl} = useRuntimeConfig().public;
    const token = useCookie<AuthToken | null>("jwt");

    return {baseURL: apiUrl,
    onRequest({ options }) {
        if (token.value) {
            const headers = new Headers(options.headers);
            headers.set("Authorization", `Bearer ${token.value.token}`);
            options.headers = headers;
        }
    }}
});