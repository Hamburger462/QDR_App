<script setup lang="ts">
import type { User } from "~/shared/types/user";

const props = defineProps<{ user: User; saved?: boolean }>();
const emit = defineEmits<{ edit: [] }>();

const initial = computed(() => props.user.username?.charAt(0).toUpperCase() ?? "");
</script>

<template>
    <section aria-labelledby="profile-details-title" class="overflow-hidden rounded-lg border border-border">
        <div class="flex items-center gap-4 bg-surface px-5 py-4">
            <div
                aria-hidden="true"
                class="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary-light text-2xl font-semibold text-primary-hover"
            >
                {{ initial }}
            </div>

            <div class="min-w-0 flex-1">
                <h2 id="profile-details-title" class="truncate text-lg font-semibold text-text">
                    {{ user.username }}
                </h2>
                <p v-if="saved" role="status" class="text-sm text-primary-hover">Changes saved.</p>
            </div>

            <AppButton @click="emit('edit')">Edit profile</AppButton>
        </div>

        <dl class="divide-y divide-border">
            <div class="grid gap-1 px-5 py-3 sm:grid-cols-[10rem_1fr] sm:gap-4">
                <dt class="text-sm text-muted">Email</dt>
                <dd class="min-w-0 wrap-break-words text-sm text-text">{{ user.email }}</dd>
            </div>

            <div class="grid gap-1 px-5 py-3 sm:grid-cols-[10rem_1fr] sm:gap-4">
                <dt class="text-sm text-muted">Role</dt>
                <dd class="text-sm text-text">{{ user.role }}</dd>
            </div>

            <div class="grid gap-1 px-5 py-3 sm:grid-cols-[10rem_1fr] sm:gap-4">
                <dt class="text-sm text-muted">Verification</dt>
                <dd>
                    <span
                        v-if="user.isVerified"
                        class="inline-flex rounded-full bg-primary-light px-2.5 py-0.5 text-xs font-medium text-primary-hover"
                    >
                        Verified
                    </span>
                    <span
                        v-else
                        class="inline-flex rounded-full border border-border bg-surface px-2.5 py-0.5 text-xs font-medium text-muted"
                    >
                        Not verified
                    </span>
                </dd>
            </div>
        </dl>
    </section>
</template>