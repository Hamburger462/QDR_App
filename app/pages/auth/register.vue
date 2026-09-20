<script setup lang="ts">
const username = ref<string>("");
const email = ref<string>("");
const password = ref<string>("");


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
        <button>Register new user</button>
    </div>
</template>