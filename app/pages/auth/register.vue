<script setup lang="ts">
import type { Register } from '~/shared/types/auth';

const username = ref<string>("");
const email = ref<string>("");
const password = ref<string>("");

const { useRegister } = useAuth();

const handleSubmit = (e: Event) => {
    e.preventDefault();

    const user = {
        username: username.value,
        email: email.value,
        password: password.value,
    };

    const token = useRegister(user);
    console.log(token);
}
</script>

<template>
    <div>
        <h3>Register</h3>
        <form>
            <label name="username">
                <div>Username</div>
                <input type="text" v-model="username">
            </label>
            <label name="Email">
                <div>Email</div>
                <input type="text" v-model="email">
            </label>
            <label name="Password">
                <div>Password</div>
                <input type="text" v-model="password">
            </label>
        </form>
        <button @click="handleSubmit">Register new user</button>
    </div>
</template>