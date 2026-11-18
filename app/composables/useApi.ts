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

    const setWithTokenAuthorization = createUseFetch({
        baseURL: apiUrl,
        onRequest({options}){
            if(token.value){
                options.headers.set("Authorization", `Bearer ${token.value?.token}`)
            }
        }
    })

    return {callWithTokenAuthorization, setWithTokenAuthorization};
};
