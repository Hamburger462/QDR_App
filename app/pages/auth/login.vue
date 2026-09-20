<script setup lang="ts">
const email = ref<string>("");
const password = ref<string>("");

const {useLogin} = useAuth();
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
        <button>Login into an existing user</button>
    </div>
</template>