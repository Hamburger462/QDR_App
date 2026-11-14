<script setup lang="ts">
const { user } = useUsers();

watch(user, () => {
    console.log("User changed");
    console.log(user.value);
})
</script>

<template>
    <header class="mx-auto">
        <h1>Header</h1>
        <nav class="flex justify-between">
            <ULink to="/">
                Home
            </ULink>
            <ULink to="/organizations">
                Orgs
            </ULink>
            <template v-if="user == null">
                <ULink to="/auth/register/">
                    Register
                </ULink>
                <ULink to="/auth/login/">
                    Login
                </ULink>
            </template>
            <ULink to="/profile/" v-else>
                Profile
            </ULink>
        </nav>
    </header>
</template>