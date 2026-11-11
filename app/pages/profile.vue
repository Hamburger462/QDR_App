<script setup lang="ts">
    const { user, setMe, logoutMe } = useUsers();
    setMe();
</script>

<template>
    <div>
        <h2>Profile</h2>
        {{ user ? user.username : "No user present" }}
        <button v-if="user != null" @click="logoutMe">Logout</button>
    </div>
</template>