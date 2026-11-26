<script setup lang="ts">
const route = useRoute();

const id = computed(() => route.params.id as string);

const { data: org, error } = await useFetchOrg(() => id.value);

useHead({ title: () => org.value?.name ?? "Organization" });
</script>

<template>
    <div class="mx-auto w-full max-w-2xl px-4 py-8 sm:py-12">
        <NuxtLink
            to="/organizations"
            class="mb-4 inline-block text-sm text-primary-hover hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
            Back to organizations
        </NuxtLink>

        <template v-if="org">
            <OrgsOrgDetails :org="org" />

            <section aria-labelledby="org-events-title" class="mt-10">
                <h2 id="org-events-title" class="mb-4 text-lg font-semibold text-text">Events</h2>
                <OrgsOrgEvents :key="id" :organization-id="id" />
            </section>
        </template>

        <div v-else role="alert" class="rounded-lg border border-border bg-surface px-5 py-6">
            <template v-if="error?.statusCode === 404">
                <p class="font-medium text-text">We couldn’t find this organization.</p>
                <p class="mt-1 text-sm text-muted">It may have been removed.</p>
            </template>
            <template v-else>
                <p class="font-medium text-text">Couldn’t load this organization.</p>
                <p class="mt-1 text-sm text-muted">Reload the page to try again.</p>
            </template>
        </div>
    </div>
</template>