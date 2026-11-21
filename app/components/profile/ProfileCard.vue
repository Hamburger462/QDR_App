<script setup lang="ts">
import type { User } from "~/shared/types/user";

defineProps<{ user: User }>();
const emit = defineEmits<{ updated: [user: User] }>();

// Switches between reading the profile and editing it
const editing = ref(false);
const saved = ref(false);

const startEditing = () => {
    saved.value = false;
    editing.value = true;
};

const onSaved = (updated: User) => {
    emit("updated", updated);
    editing.value = false;
    saved.value = true;
};
</script>

<template>
    <ProfileEditForm
        v-if="editing"
        :user="user"
        @saved="onSaved"
        @cancel="editing = false"
    />
    <ProfileDetails v-else :user="user" :saved="saved" @edit="startEditing" />
</template>