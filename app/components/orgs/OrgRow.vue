<script setup lang="ts">
import type { Org } from "~/shared/types/org";

const props = defineProps<{ org: Org }>();

const initial = computed(() => props.org.name?.charAt(0).toUpperCase() ?? "");
</script>

<template>
    <article class="flex gap-4 px-5 py-4">
        <!-- Organizations get a rounded square, people (see the profile page) get a circle -->
        <div
            aria-hidden="true"
            class="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-primary-light text-lg font-semibold text-primary-hover"
        >
            {{ initial }}
        </div>

        <div class="min-w-0 flex-1 wrap-break-words">
            <div class="flex flex-wrap items-center gap-x-2 gap-y-1">
                <h2 class="text-base font-semibold text-text">{{ org.name }}</h2>
                <span
                    v-if="org.isVerified"
                    class="inline-flex rounded-full bg-primary-light px-2.5 py-0.5 text-xs font-medium text-primary-hover"
                >
                    Verified
                </span>
            </div>

            <p v-if="org.description" class="mt-1 line-clamp-2 text-sm text-text">
                {{ org.description }}
            </p>

            <a
                v-if="org.email"
                :href="`mailto:${org.email}`"
                class="mt-1 inline-block text-sm text-primary-hover hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
                {{ org.email }}
            </a>
        </div>
    </article>
</template>