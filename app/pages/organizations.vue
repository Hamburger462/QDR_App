<script setup lang="ts">
    const { getAllOrgs } = useOrgs();
    const orgs = ref();
    async function addOrgs(){
        orgs.value = await getAllOrgs();
    }
</script>

<template>
    <div>
        <h2>Organizations</h2>
        
        <button @click="addOrgs">Load orgs</button>
        <div v-for="org in orgs?.items">
            {{ org.name }}
        </div>
    </div>
</template>