<script setup lang="ts">
import type { ValidationError } from "~/shared/types/requests/eventRequests";

const emit = defineEmits<{ created: [] }>();

const { user } = useUsers();
const { orgs, pending: orgsPending, error: orgsError, load: loadOrgs } = useMyOrgs();
const { createEvent, pending, error } = useCreateEvent();

const formId = useId();
const open = ref(false);
const submitted = ref(false);

const organizationId = ref("");
const name = ref("");
const date = ref(""); // value of the datetime-local input: local time, no time zone
const location = ref("");
const description = ref("");

const creatableOrgs = computed(() => orgs.value.filter(canCreateEvents));

// "Acme (Owner)". Organizations where the user can't create events stay visible but can't be picked.
const organizationOptions = computed(() =>
    orgs.value.map((o) => {
        const allowed = canCreateEvents(o);

        return {
            value: o.id,
            label: allowed ? `${o.name} (${o.position})` : `${o.name} (${o.position}, can’t create events)`,
            disabled: !allowed,
        };
    }),
);

const canSubmit = computed(() => !orgsPending.value && !orgsError.value && creatableOrgs.value.length > 0);

const orgsErrorMessage = computed(() =>
    orgsError.value?.statusCode === 401
        ? "Your session has expired. Log in again to create events."
        : "Couldn’t load your organizations.",
);

// Load the organizations each time the modal opens, so the positions are current
watch(open, async (isOpen) => {
    if (!isOpen) return;

    error.value = null;
    submitted.value = false;

    await loadOrgs();

    if (!creatableOrgs.value.some((o) => o.id === organizationId.value)) {
        organizationId.value = creatableOrgs.value[0]?.id ?? "";
    }
});

// Invalid input comes back as a 400 with a list of { propertyName, errorMessage }
const fieldError = (field: string) => {
    const data = error.value?.data;
    if (!Array.isArray(data)) return undefined;

    return (data as ValidationError[]).find((e) => e.propertyName.toLowerCase() === field)?.errorMessage;
};

// An empty date can't be sent: the API can't read "" as a date
const dateError = computed(
    () => fieldError("date") ?? (submitted.value && !date.value ? "Choose a date and time." : undefined),
);

// Anything that isn't a problem with one field
const formError = computed(() => {
    if (!error.value || Array.isArray(error.value.data)) return null;

    switch (error.value.statusCode) {
        case 401:
            return "Your session has expired. Log in again to create events.";
        case 400:
            return "Couldn’t create the event. Only owners, admins and organizers of an organization can create its events.";
        default:
            return "Couldn’t create the event. Try again.";
    }
});

const submit = async () => {
    submitted.value = true;
    if (!canSubmit.value || !date.value) return;

    const created = await createEvent({
        name: name.value.trim(),
        description: description.value.trim() || undefined,
        date: new Date(date.value).toISOString(),
        location: location.value.trim(),
        organizationId: organizationId.value,
    });

    if (!created) return;

    name.value = "";
    date.value = "";
    location.value = "";
    description.value = "";
    open.value = false;
    emit("created");
};
</script>

<template>
    <!-- Only for logged-in users -->
    <div v-if="user">
        <AppButton variant="primary" @click="open = true">Create event</AppButton>

        <UModal
            v-model:open="open"
            title="Create event"
            description="Pick the organization this event belongs to."
            :dismissible="!pending"
            :close="!pending"
            :ui="{
                content: 'border border-text/60 bg-background ring-0',
                header: 'bg-surface',
                title: 'text-lg font-semibold text-text',
                footer: 'justify-end gap-2',
            }"
        >
            <template #body>
                <p v-if="orgsPending" role="status" class="text-sm text-muted">
                    Loading your organizations…
                </p>

                <div
                    v-else-if="orgsError"
                    role="alert"
                    class="flex flex-wrap items-center justify-between gap-3 rounded-md bg-danger-light px-4 py-3 text-sm text-text"
                >
                    <p>{{ orgsErrorMessage }}</p>
                    <AppButton v-if="orgsError.statusCode !== 401" @click="loadOrgs">Try again</AppButton>
                </div>

                <p v-else-if="!creatableOrgs.length" class="text-sm text-text">
                    You can create events once you’re an owner, admin or organizer of an organization.
                </p>

                <form v-else :id="formId" novalidate class="grid gap-4" @submit.prevent="submit">
                    <p
                        v-if="formError"
                        role="alert"
                        class="rounded-md bg-danger-light px-3 py-2 text-sm text-text"
                    >
                        {{ formError }}
                    </p>

                    <AppSelectField
                        v-model="organizationId"
                        label="Organization"
                        :options="organizationOptions"
                        :error="fieldError('organizationid')"
                    />
                    <AppTextField v-model="name" label="Event name" :error="fieldError('name')" />
                    <AppTextField
                        v-model="date"
                        label="Date and time"
                        type="datetime-local"
                        :error="dateError"
                    />
                    <AppTextField v-model="location" label="Location" :error="fieldError('location')" />
                    <AppTextField
                        v-model="description"
                        label="Description (optional)"
                        multiline
                        :rows="4"
                        :error="fieldError('description')"
                    />
                </form>
            </template>

            <template #footer>
                <AppButton :disabled="pending" @click="open = false">Cancel</AppButton>
                <AppButton
                    type="submit"
                    variant="primary"
                    :form="formId"
                    :disabled="!canSubmit"
                    :loading="pending"
                >
                    {{ pending ? "Creating…" : "Create event" }}
                </AppButton>
            </template>
        </UModal>
    </div>
</template>