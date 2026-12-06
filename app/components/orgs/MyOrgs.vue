<script setup lang="ts">
const { orgs, pending, error, load } = useMyOrgs();

onMounted(load);
</script>

<template>
    <!-- Nothing to show when the user isn't in any organization -->
    <section v-if="pending || error || orgs.length" aria-labelledby="my-orgs-heading">
        <h2 id="my-orgs-heading" class="mb-4 text-xl font-semibold text-text">Your organizations</h2>

        <p v-if="pending" role="status" class="text-sm text-muted">Loading…</p>

        <p v-else-if="error" role="alert" class="rounded-md bg-danger-light px-4 py-3 text-sm text-text">
            Couldn’t load your organizations.
        </p>

        <ul v-else class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <li v-for="org in orgs" :key="org.id">
                <NuxtLink
                    :to="`/organization-${org.id}`"
                    class="flex items-center justify-between gap-3 rounded-lg border border-text/40 px-4 py-3 transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                    <span class="min-w-0 truncate font-medium text-text">{{ org.name }}</span>
                    <span class="shrink-0 rounded-full bg-primary-light px-2.5 py-0.5 text-xs font-medium text-primary-hover">
                        {{ org.position }}
                    </span>
                </NuxtLink>
            </li>
        </ul>
    </section>
</template>