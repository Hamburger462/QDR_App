<script setup lang="ts">
import { type DataPage } from '~/shared/types/pages';
import { type Org } from '~/shared/types/org';
import { setWithTokenAuthorization } from '~/composables/useApi';

// const { orgs, setAllOrgs } = useOrgs();
const orgs = useState<DataPage<Org> | null>("orgs");
const { data, error } = await setWithTokenAuthorization<DataPage<Org>>("/api/orgs", { method: "GET" });
console.log(data.value, error.value?.statusCode, error.value?.message);

orgs.value = data.value || null;
console.log(data.value)
</script>

<template>
    <div>
        <h2>Organizations</h2>

        <div v-for="org in orgs?.items">
            {{ org.name }}
        </div>
    </div>
</template>