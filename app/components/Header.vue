<script setup lang="ts">
const { user } = useUsers();

watch(user, () => {
    console.log("User changed");
    console.log(user.value);
})
</script>

<template>
    <header>
        <h1>Header</h1>
        <nav>
            <NuxtLink to="/">
                Home
            </NuxtLink>
            <template v-if="user == null">
                <NuxtLink to="/auth/register/">
                    Register
                </NuxtLink>
                <NuxtLink to="/auth/login/">
                    Login
                </NuxtLink>
            </template>
            <NuxtLink to="/profile/" v-else>
                Profile
            </NuxtLink>
        </nav>
        <NavGoBackButton />
    </header>
</template>