<script setup lang="ts">
const router = useRouter();

const GoBackInHistory = () => {
    router.go(-1);
}
</script>

<template>
    <button
        type="button"
        class="inline-flex items-center gap-1 rounded-md py-1.5 pr-3 pl-2 text-sm font-medium text-primary-hover transition-colors hover:bg-primary-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        @click="GoBackInHistory"
    >
        <svg
            viewBox="0 0 20 20"
            class="h-4 w-4"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
        >
            <path d="M12.5 4.5 7 10l5.5 5.5" />
        </svg>
        Go back
    </button>
</template>