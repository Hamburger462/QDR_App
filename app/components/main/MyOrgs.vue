<script setup lang="ts">
const { orgs, pending, error, load } = useMyOrgs();

onMounted(load);
</script>

<template>
    <section aria-labelledby="my-orgs-title">
        <h2 id="my-orgs-title" class="mb-3 text-base font-semibold text-text">Your organizations</h2>

        <p v-if="pending" role="status" class="text-sm text-muted">Loading…</p>
        <p v-else-if="error" class="text-sm text-text">Couldn’t load your organizations.</p>
        <p v-else-if="!orgs.length" class="text-sm text-muted">You’re not part of an organization yet.</p>

        <ul v-else class="divide-y divide-border overflow-hidden rounded-lg border border-text/40">
            <li v-for="org in orgs" :key="org.id">
                <NuxtLink
                    :to="`/organization-${org.id}`"
                    class="flex items-center justify-between gap-3 px-4 py-3 transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
                >
                    <span class="min-w-0 truncate text-sm font-medium text-text">{{ org.name }}</span>
                    <span class="shrink-0 text-xs text-muted">{{ org.position }}</span>
                </NuxtLink>
            </li>
        </ul>
    </section>
</template>