<script setup lang="ts">
const { user } = useUsers();
</script>

<template>
    <aside aria-label="Organizations" class="grid gap-8">
        <MainMyOrgs v-if="user" />
        <MainOrgsPreview />
    </aside>
</template>