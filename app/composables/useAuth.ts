import type { Login, Register } from "~/shared/types/auth";

export const useAuth = () => {
    // const baseUrl = "http://localhost:5087";
    const baseUrl = "https://localhost:7004";
    const useRegister = async (data: Register) => {
        console.log("Call made");
        const response = await useFetch(`${baseUrl}/auth/register`, {
            method: "POST",
            body: data
        });
        console.log("Call ended")
        return response.data;
    }

    const useLogin = async (data: Login) => {
        const response = await useFetch(`${baseUrl}/auth/login`, {
            body: data
        });
        return response.data;
    }

    return {useRegister, useLogin};
}