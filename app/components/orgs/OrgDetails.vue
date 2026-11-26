<script setup lang="ts">
import type { Org } from "~/shared/types/org";

const props = defineProps<{ org: Org }>();

const initial = computed(() => props.org.name?.charAt(0).toUpperCase() ?? "");
</script>

<template>
    <article class="overflow-hidden rounded-lg border border-text/60">
        <header class="flex gap-4 bg-surface px-5 py-5">
            <div
                aria-hidden="true"
                class="flex h-20 w-20 shrink-0 items-center justify-center rounded-md bg-primary-light text-3xl font-bold text-primary-hover"
            >
                {{ initial }}
            </div>

            <div class="min-w-0 flex-1 wrap-break-words">
                <h1 class="text-2xl font-bold leading-tight tracking-tight text-text">{{ org.name }}</h1>
                <span
                    v-if="org.isVerified"
                    class="mt-2 inline-flex rounded-full bg-primary-light px-2.5 py-0.5 text-xs font-medium text-primary-hover"
                >
                    Verified
                </span>
            </div>
        </header>

        <div class="px-5 py-5">
            <p
                v-if="org.description"
                class="max-w-prose whitespace-pre-line text-base leading-relaxed text-text"
            >
                {{ org.description }}
            </p>
            <p v-else class="text-sm text-muted">No description provided.</p>
        </div>

        <footer v-if="org.email" class="border-t border-border px-5 py-3 text-sm text-muted">
            Contact
            <a
                :href="`mailto:${org.email}`"
                class="break-all text-primary-hover hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
                {{ org.email }}
            </a>
        </footer>
    </article>
</template>