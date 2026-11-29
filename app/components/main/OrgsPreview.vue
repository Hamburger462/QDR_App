<script setup lang="ts">
// The first page of organizations (A to Z); only the first few are shown here
const { data, error, status } = useFetchOrgs();

const orgs = computed(() => data.value?.items?.slice(0, 5) ?? []);
</script>

<template>
    <section aria-labelledby="orgs-preview-title">
        <h2 id="orgs-preview-title" class="mb-3 text-base font-semibold text-text">Organizations</h2>

        <p v-if="status === 'pending'" role="status" class="text-sm text-muted">Loading…</p>
        <p v-else-if="error" class="text-sm text-text">Couldn’t load organizations.</p>
        <p v-else-if="!orgs.length" class="text-sm text-muted">No organizations yet.</p>

        <template v-else>
            <ul class="divide-y divide-border overflow-hidden rounded-lg border border-text/40">
                <li v-for="org in orgs" :key="org.id">
                    <NuxtLink
                        :to="`/organization-${org.id}`"
                        class="flex items-center justify-between gap-3 px-4 py-3 transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
                    >
                        <span class="min-w-0 truncate text-sm font-medium text-text">{{ org.name }}</span>
                        <span
                            v-if="org.isVerified"
                            class="shrink-0 rounded-full bg-primary-light px-2 py-0.5 text-xs font-medium text-primary-hover"
                        >
                            Verified
                        </span>
                    </NuxtLink>
                </li>
            </ul>

            <NuxtLink
                to="/organizations"
                class="mt-3 inline-block text-sm text-primary-hover hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
                See all organizations
            </NuxtLink>
        </template>
    </section>
</template>