export default defineNuxtRouteMiddleware((to, from) => {
    const { user } = useUsers();

    if(!user.value){
        return navigateTo("/");
    }
});