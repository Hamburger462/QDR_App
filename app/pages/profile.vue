<script setup lang="ts">
    definePageMeta({
        "middleware": "auth"
    });
    const { user, setMe, logoutMe } = useUsers();
    await callOnce("init-user", setMe);
</script>

<template>
    <div>
        <h2>Profile</h2>
        {{ user ? user.username : "No user present" }}
        <button v-if="user != null" @click="logoutMe">Logout</button>
    </div>
</template>