<script setup lang="ts">
import type { User } from "~/shared/types/user";

definePageMeta({
    "middleware": "auth"
});

const { user, setMe, logoutMe } = useUsers();
await callOnce("init-user", setMe);

const onUpdated = (updated: User) => {
    user.value = updated;
};

const logout = async () => {
    logoutMe();
    await navigateTo("/");
};
</script>

<template>
    <div class="mx-auto w-full max-w-2xl px-4 py-8 sm:py-12">
        <div class="mb-6 flex items-center justify-between gap-4">
            <h1 class="text-2xl font-bold tracking-tight text-text">Profile</h1>
            <AppButton v-if="user" @click="logout">Log out</AppButton>
        </div>

        <template v-if="user">
            <ProfileCard :user="user" @updated="onUpdated" />
            <ProfileDeleteAccount :user="user" />
        </template>

        <div v-else class="rounded-lg border border-border bg-surface px-5 py-6">
            <p class="font-medium text-text">We couldn’t load your profile.</p>
            <p class="mt-1 text-sm text-muted">Your session may have expired. Log in again to see it.</p>
            <AppButton to="/auth/login/" variant="primary" class="mt-4">Log in</AppButton>
        </div>
    </div>
</template>