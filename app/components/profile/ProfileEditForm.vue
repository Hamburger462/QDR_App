<script setup lang="ts">
import type { User } from "~/shared/types/user";
import type { UpdateUserRequest } from "~/shared/types/requests/userRequests";
import type { ValidationError } from "~/shared/types/requests/eventRequests";

const props = defineProps<{ user: User }>();
const emit = defineEmits<{ saved: [user: User]; cancel: [] }>();

const { updateUser, pending, error } = useUpdateUser();

const username = ref(props.user.username);
const email = ref(props.user.email);

// Move focus into the form when it replaces the read-only view
const usernameField = useTemplateRef<{ focus: () => void }>("usernameField");
onMounted(() => usernameField.value?.focus());

// Invalid input comes back as a 400 with a list of { propertyName, errorMessage }
const fieldError = (field: string) => {
    const data = error.value?.data;
    if (!Array.isArray(data)) return undefined;

    return (data as ValidationError[]).find((e) => e.propertyName.toLowerCase() === field)?.errorMessage;
};

// Anything that isn't a problem with one field
const formError = computed(() => {
    if (!error.value || Array.isArray(error.value.data)) return null;

    switch (error.value.statusCode) {
        case 401:
            return "Your session has expired. Log in again to save changes.";
        case 404:
            return "This account no longer exists.";
        case 400:
            return "Couldn’t save your changes. That email may already be in use.";
        default:
            return "Couldn’t save your changes. Try again.";
    }
});

const submit = async () => {
    // Only send what changed
    const changes: UpdateUserRequest = {};
    if (username.value.trim() !== props.user.username) changes.username = username.value.trim();
    if (email.value.trim() !== props.user.email) changes.email = email.value.trim();

    if (Object.keys(changes).length === 0) {
        emit("cancel");
        return;
    }

    if (await updateUser(props.user.id, changes)) {
        emit("saved", { ...props.user, ...changes });
    }
};
</script>

<template>
    <form novalidate class="overflow-hidden rounded-lg border border-border" @submit.prevent="submit">
        <div class="bg-surface px-5 py-4">
            <h2 class="text-lg font-semibold text-text">Edit profile</h2>
        </div>

        <div class="space-y-4 px-5 py-5">
            <p
                v-if="formError"
                role="alert"
                class="rounded-md bg-danger-light px-3 py-2 text-sm text-[color-mix(in_srgb,var(--color-danger),black_20%)]"
            >
                {{ formError }}
            </p>

            <AppTextField
                ref="usernameField"
                v-model="username"
                label="Username"
                autocomplete="username"
                :error="fieldError('username')"
            />
            <AppTextField
                v-model="email"
                label="Email"
                type="email"
                autocomplete="email"
                :error="fieldError('email')"
            />
        </div>

        <div class="flex justify-end gap-2 border-t border-border px-5 py-3">
            <AppButton :disabled="pending" @click="emit('cancel')">Cancel</AppButton>
            <AppButton type="submit" variant="primary" :loading="pending">
                {{ pending ? "Saving…" : "Save changes" }}
            </AppButton>
        </div>
    </form>
</template>