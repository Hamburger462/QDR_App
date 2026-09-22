export const useJWT = () => {
    const token = useState<string | null>("jwt", () => null);
    const readToken = () => {
        return computed(() => token.value);
    };

    const setToken = (data: string) => {
        token.value = data;
    }
    return {readToken, setToken};
}