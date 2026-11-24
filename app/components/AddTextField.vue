<script setup lang="ts">
defineProps<{
    label: string;
    type?: string;
    autocomplete?: string;
    hint?: string;
    error?: string;
    multiline?: boolean;
    rows?: number;
}>();

const model = defineModel<string>({ required: true });

const id = useId();
const input = useTemplateRef<HTMLInputElement | HTMLTextAreaElement>("input");

defineExpose({ focus: () => input.value?.focus() });

// text-base on small screens keeps iOS from zooming in when the field is focused
const fieldClass =
    "block w-full rounded-md border border-text/60 bg-background px-3 py-2 text-base text-text transition-colors focus:border-primary focus:outline-2 focus:outline-offset-1 focus:outline-primary aria-invalid:border-danger sm:text-sm";
</script>

<template>
    <div>
        <label :for="id" class="mb-1.5 block text-sm font-medium text-text">{{ label }}</label>
        <textarea
            v-if="multiline"
            :id="id"
            ref="input"
            v-model="model"
            :rows="rows ?? 4"
            :autocomplete="autocomplete"
            :aria-invalid="error ? 'true' : undefined"
            :aria-describedby="error || hint ? `${id}-message` : undefined"
            :class="[fieldClass, 'resize-y']"
        />
        <input
            v-else
            :id="id"
            ref="input"
            v-model="model"
            :type="type ?? 'text'"
            :autocomplete="autocomplete"
            :aria-invalid="error ? 'true' : undefined"
            :aria-describedby="error || hint ? `${id}-message` : undefined"
            :class="fieldClass"
        />
        <p
            v-if="error"
            :id="`${id}-message`"
            class="mt-1.5 text-sm text-[color-mix(in_srgb,var(--color-danger),black_20%)]"
        >
            {{ error }}
        </p>
        <p v-else-if="hint" :id="`${id}-message`" class="mt-1.5 text-sm text-muted">
            {{ hint }}
        </p>
    </div>
</template>