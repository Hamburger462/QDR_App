export const useAuth = () => {
    const baseUrl = "http://localhost:5087";
    const useRegister = async () => {
        const response = await useFetch(`${baseUrl}/auth/register`, {
            body: {}
        });
        return response.data;
    }

    const useLogin = async () => {
        const response = await useFetch(`${baseUrl}/auth/login`, {
            body: {}
        });
        return response.data;
    }

    return {useRegister, useLogin};
}