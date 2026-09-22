<script setup lang="ts">
    console.log("Profile mounted");
    const { readToken } = useJWT();
    const { getMe, user } = useUsers();
    getMe();
</script>

<template>
    <div>
        <h2>Profile</h2>
        {{ user ? user.username : "No user present" }}
    </div>
</template>