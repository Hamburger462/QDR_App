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
    <div>
        <h3>Login</h3>
        <form>
            <label name="Email">
                <div>Email</div>
                <input type="text" v-model="email">
            </label>
            <label name="Password">
                <div>Password</div>
                <input type="text" v-model="password">
            </label>
        </form>
        <button @click="handleSubmit">Login into an existing user</button>
    </div>
</template>