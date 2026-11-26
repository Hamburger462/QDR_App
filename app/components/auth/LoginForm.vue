<script setup lang="ts">
import type { Login } from '~/shared/types/auth';

const email = ref<string>("");
const password = ref<string>("");

const {useLogin} = useAuth();

const handleSubmit = (e: Event) => {
    e.preventDefault();

    const user: Login = {
        email: email.value,
        password: password.value,
    };
    
    useLogin(user);
}
</script>

<template>
    <section aria-labelledby="login-title" class="w-full max-w-sm">
        <h2 id="login-title" class="mb-6 text-2xl font-bold tracking-tight text-text">Login</h2>

        <form novalidate class="grid gap-4" @submit.prevent="handleSubmit">
            <AppTextField v-model="email" label="Email" type="email" autocomplete="email" />
            <AppTextField v-model="password" label="Password" type="password" autocomplete="current-password" />
            <AppButton type="submit" variant="primary" class="mt-2 w-full">Login</AppButton>
        </form>
    </section>
</template>