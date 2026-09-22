import type { Login, Register } from "~/shared/types/auth";

export const useAuth = () => {
    const baseUrl = "http://localhost:5087";
    // const baseUrl = "https://localhost:7004";
    const useRegister = async (data: Register) => {
        console.log("Call made");
        const response = await $fetch<string>(`${baseUrl}/api/auth/register`, {
            method: "POST",
            body: data
        });
        console.log("Call ended")
        return response;
    }

    const useLogin = async (data: Login) => {
        const response = await $fetch<string>(`${baseUrl}/api/auth/login`, {
            method: "POST",
            body: data
        });
        return response;
    }

    return {useRegister, useLogin};
}