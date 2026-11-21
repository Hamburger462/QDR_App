<script setup lang="ts">
// Opening /auth on its own would show an empty panel
definePageMeta({ redirect: "/auth/login/" });

const tab = "-mb-px border-b-2 px-4 py-3 text-center text-sm transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary";
const tabActive = "border-primary bg-background font-semibold text-text";
const tabInactive = "border-transparent font-medium text-muted hover:text-text";
</script>

<template>
    <div class="mx-auto w-full max-w-md px-4 py-10 sm:py-16">
        <div class="overflow-hidden rounded-lg border border-text/60">
            <nav aria-label="Account" class="grid grid-cols-2 border-b border-border bg-surface">
                <ULink to="/auth/login/" raw :class="tab" :active-class="tabActive" :inactive-class="tabInactive">
                    Login
                </ULink>
                <ULink to="/auth/register/" raw :class="tab" :active-class="tabActive" :inactive-class="tabInactive">
                    Register
                </ULink>
            </nav>

            <div class="px-6 py-6">
                <NuxtPage />
            </div>
        </div>
    </div>
</template>