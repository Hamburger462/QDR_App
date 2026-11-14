<script setup lang="ts">
const { orgs, setAllOrgs } = useOrgs();
await callOnce("init-orgs", setAllOrgs);
</script>

<template>
    <div>
        <h2>Organizations</h2>

        <div v-for="org in orgs?.items">
            {{ org.name }}
        </div>
    </div>
</template>