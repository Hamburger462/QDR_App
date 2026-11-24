<script setup lang="ts">
defineProps<{
    label: string;
    options: { value: string; label: string; disabled?: boolean }[];
    error?: string;
}>();

const model = defineModel<string>({ required: true });

const id = useId();
</script>

<template>
    <div>
        <label :for="id" class="mb-1.5 block text-sm font-medium text-text">{{ label }}</label>
        <select
            :id="id"
            v-model="model"
            :aria-invalid="error ? 'true' : undefined"
            :aria-describedby="error ? `${id}-message` : undefined"
            class="block w-full rounded-md border border-text/60 bg-background px-3 py-2 text-base text-text transition-colors focus:border-primary focus:outline-2 focus:outline-offset-1 focus:outline-primary aria-invalid:border-danger sm:text-sm"
        >
            <option
                v-for="option in options"
                :key="option.value"
                :value="option.value"
                :disabled="option.disabled"
            >
                {{ option.label }}
            </option>
        </select>
        <p
            v-if="error"
            :id="`${id}-message`"
            class="mt-1.5 text-sm text-[color-mix(in_srgb,var(--color-danger),black_20%)]"
        >
            {{ error }}
        </p>
    </div>
</template>