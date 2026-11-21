<script setup lang="ts">
// Wraps a list and emits `load` once the bottom of the screen has reached `threshold` of the
// way down the list (0.5 = the middle of the list). It knows nothing about what is being loaded.
const props = withDefaults(
    defineProps<{
        // false while loading, after an error, or when there is nothing left to load
        canLoad: boolean;
        threshold?: number;
    }>(),
    { threshold: 0.5 },
);

const emit = defineEmits<{ load: [] }>();

const root = useTemplateRef<HTMLElement>("root");
let frame = 0;

const check = () => {
    const el = root.value;
    if (!el || !props.canLoad) return;

    const { top, height } = el.getBoundingClientRect();
    // How far into the list the bottom edge of the screen has got
    if (window.innerHeight - top >= height * props.threshold) emit("load");
};

const schedule = () => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
        frame = 0;
        check();
    });
};

// Once a load has finished and the new items are in the DOM, look again:
// the list may still be too short to scroll, so more has to be loaded straight away
watch(
    () => props.canLoad,
    (can) => {
        if (can) check();
    },
    { flush: "post" },
);

onMounted(() => {
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
});

onBeforeUnmount(() => {
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
    cancelAnimationFrame(frame);
});
</script>

<template>
    <div ref="root">
        <slot />
    </div>
</template>