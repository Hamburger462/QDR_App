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

const { user } = useUsers();
</script>

<template>
    <div class="mx-auto w-full max-w-6xl space-y-10 px-4 py-8 sm:py-12">
        <PageIntro
            title="Organizations"
            description="Open an organization to see its events and how to contact it."
        >
            <AppButton v-if="!user" to="/auth/login/" variant="primary">Login / Register</AppButton>
            <AppButton to="/">See events</AppButton>
        </PageIntro>

        <OrgsMyOrgs v-if="user" />

        <section aria-labelledby="all-orgs-heading">
            <h2 id="all-orgs-heading" class="mb-4 text-xl font-semibold text-text">All organizations</h2>

            <p v-if="error" role="alert" class="rounded-md bg-danger-light px-4 py-3 text-sm text-text">
                Couldn’t load organizations. Reload the page to try again.
            </p>

            <p v-else-if="!orgs?.items?.length" class="text-sm text-muted">No organizations yet.</p>

            <ul v-else class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <li v-for="org in orgs?.items" :key="org.id">
                    <OrgsOrgCard :org="org" />
                </li>
            </ul>
        </section>
    </div>
</template>