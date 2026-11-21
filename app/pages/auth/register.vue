<script setup lang="ts">
import type { Register } from '~/shared/types/auth';

const username = ref<string>("");
const email = ref<string>("");
const password = ref<string>("");

const { useRegister } = useAuth();

const handleSubmit = (e: Event) => {
    e.preventDefault();

    const user: Register = {
        username: username.value,
        email: email.value,
        password: password.value,
    };
    
    useRegister(user);
}
</script>

<template>
    <div>
        <h1 class="sr-only">Register</h1>
        <form novalidate class="grid gap-4" @submit.prevent="handleSubmit">
            <AppTextField
                v-model="username"
                label="Username"
                autocomplete="username"
                hint="At least 6 characters."
            />
            <AppTextField v-model="email" label="Email" type="email" autocomplete="email" />
            <AppTextField
                v-model="password"
                label="Password"
                type="password"
                autocomplete="new-password"
                hint="At least 8 characters."
            />
            <AppButton type="submit" variant="primary" class="mt-2 w-full">Register</AppButton>
        </form>
    </div>
</template>