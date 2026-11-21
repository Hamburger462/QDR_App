<script setup lang="ts">
withDefaults(
    defineProps<{
        variant?: "primary" | "secondary" | "danger";
        type?: "button" | "submit";
        to?: string;
        loading?: boolean;
        disabled?: boolean;
    }>(),
    { variant: "secondary", type: "button" },
);

const NuxtLink = resolveComponent("NuxtLink");

const variants = {
    primary: "bg-primary text-white hover:bg-primary-hover",
    secondary: "border border-text/60 bg-background text-text hover:bg-surface",
    // `danger` on its own is only about 4.2:1 against white, so the button uses a darker mix of it
    danger: "bg-[color-mix(in_srgb,var(--color-danger),black_20%)] text-white hover:bg-[color-mix(in_srgb,var(--color-danger),black_35%)]",
};
</script>

<template>
    <component
        :is="to ? NuxtLink : 'button'"
        :to="to"
        :type="to ? undefined : type"
        :disabled="to ? undefined : disabled || loading"
        :aria-busy="loading || undefined"
        :class="[
            'inline-flex items-center justify-center rounded-md px-3.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-60',
            variants[variant],
        ]"
    >
        <slot />
    </component>
</template>