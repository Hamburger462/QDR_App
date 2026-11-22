<script setup lang="ts">
const props = withDefaults(
    defineProps<{
        date: string | Date;
        size?: "sm" | "lg";
    }>(),
    { size: "sm" },
);

const parsed = computed(() => new Date(props.date));
const day = computed(() => parsed.value.getDate());
const month = computed(() => parsed.value.toLocaleDateString(undefined, { month: "short" }));

// <time datetime> needs a machine-readable value; a Date passed straight through would become a locale string
const iso = computed(() => (Number.isNaN(parsed.value.getTime()) ? undefined : parsed.value.toISOString()));
</script>

<template>
    <time
        :datetime="iso"
        class="flex shrink-0 flex-col items-center justify-center rounded-md bg-primary-light text-primary-hover"
        :class="size === 'lg' ? 'h-20 w-18' : 'h-16 w-14'"
    >
        <span class="font-bold leading-none" :class="size === 'lg' ? 'text-3xl' : 'text-2xl'">{{ day }}</span>
        <span class="mt-1 font-medium leading-none" :class="size === 'lg' ? 'text-base' : 'text-sm'">{{ month }}</span>
    </time>
</template>