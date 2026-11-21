<script setup lang="ts">
import type { User } from "~/shared/types/user";

const props = defineProps<{ user: User }>();

const { deleteUser, pending, error } = useDeleteUser();
const confirming = ref(false);

const errorMessage = computed(() => {
    if (!error.value) return null;

    switch (error.value.statusCode) {
        case 401:
            return "Your session has expired. Log in again to delete your account.";
        case 404:
            return "This account no longer exists.";
        default:
            return "Couldn’t delete your account. Try again.";
    }
});

const remove = async () => {
    // useDeleteUser also clears the session when the deleted account is the signed-in one
    if (await deleteUser(props.user.id)) await navigateTo("/");
};
</script>

<template>
    <section
        aria-labelledby="delete-account-title"
        class="mt-8 rounded-lg border p-5 transition-colors"
        :class="confirming ? 'border-danger bg-danger-light' : 'border-border'"
    >
        <h2 id="delete-account-title" class="text-base font-semibold text-text">Delete account</h2>

        <template v-if="!confirming">
            <p class="mt-1 text-sm text-muted">
                Permanently deletes your account. This can’t be undone, and you’ll be signed out right away.
            </p>
            <AppButton class="mt-4" @click="confirming = true">Delete account</AppButton>
        </template>

        <template v-else>
            <p class="mt-1 text-sm text-text">
                Delete the account {{ user.username }}? This can’t be undone.
            </p>
            <p
                v-if="errorMessage"
                role="alert"
                class="mt-3 text-sm text-[color-mix(in_srgb,var(--color-danger),black_20%)]"
            >
                {{ errorMessage }}
            </p>
            <div class="mt-4 flex flex-wrap gap-2">
                <AppButton variant="danger" :loading="pending" @click="remove">
                    {{ pending ? "Deleting…" : "Delete account" }}
                </AppButton>
                <AppButton :disabled="pending" @click="confirming = false">Cancel</AppButton>
            </div>
        </template>
    </section>
</template>