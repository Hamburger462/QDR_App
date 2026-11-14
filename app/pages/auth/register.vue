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
        <h3>Register</h3>
        <form>
            <UFormField label="Username" name="username">
                <UInput type="text" v-model="username" />
            </UFormField>
            <UFormField label="Email" name="Email">
                <UInput type="text" v-model="email" />
            </UFormField>
            <UFormField label="Password" name="Password">
                <UInput type="password" v-model="password" />
            </UFormField>
        </form>
        <UButton @click="handleSubmit">Register new user</UButton>
    </div>
</template>