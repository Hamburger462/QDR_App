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
    <div class="mx-auto w-full max-w-2xl px-4 py-8 sm:py-12">
        <h1 class="mb-6 text-2xl font-bold tracking-tight text-text">Organizations</h1>

        <p v-if="error" role="alert" class="rounded-md bg-danger-light px-4 py-3 text-sm text-text">
            Couldn’t load organizations. Reload the page to try again.
        </p>

        <p v-else-if="!orgs?.items?.length" class="text-sm text-muted">No organizations yet.</p>

        <ul v-else class="divide-y divide-border overflow-hidden rounded-lg border border-text/60">
            <li v-for="org in orgs?.items" :key="org.id">
                <OrgsOrgRow :org="org" />
            </li>
        </ul>
    </div>
</template>