<script setup lang="ts">
import type { Org } from "~/shared/types/org";

const props = defineProps<{ org: Org }>();

const initial = computed(() => props.org.name?.charAt(0).toUpperCase() ?? "");
</script>

<template>
    <!-- The name link stretches over the whole card (after:inset-0), so the entire card opens the organization.
         The email link sits above it (relative z-10) so it still opens a new message. -->
    <article
        class="relative flex h-full flex-col rounded-lg border border-text/40 bg-background p-5 transition-colors hover:bg-surface has-[h2_a:focus-visible]:outline-2 has-[h2_a:focus-visible]:outline-offset-2 has-[h2_a:focus-visible]:outline-primary"
    >
        <div class="flex items-start justify-between gap-3">
            <div
                aria-hidden="true"
                class="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-primary-light text-lg font-semibold text-primary-hover"
            >
                {{ initial }}
            </div>

            <span
                v-if="org.isVerified"
                class="inline-flex rounded-full bg-primary-light px-2.5 py-0.5 text-xs font-medium text-primary-hover"
            >
                Verified
            </span>
        </div>

        <h2 class="mt-4 wrap-break-words text-base font-semibold leading-snug text-text">
            <NuxtLink
                :to="`/organization-${org.id}`"
                class="outline-hidden after:absolute after:inset-0 hover:underline"
            >
                {{ org.name }}
            </NuxtLink>
        </h2>

        <p v-if="org.description" class="mt-1 line-clamp-3 text-sm text-text">
            {{ org.description }}
        </p>

        <a
            v-if="org.email"
            :href="`mailto:${org.email}`"
            class="relative z-10 mt-auto inline-block self-start break-all pt-4 text-sm text-primary-hover hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
            {{ org.email }}
        </a>
    </article>
</template>