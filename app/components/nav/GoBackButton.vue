<script setup lang="ts">
const router = useRouter();

const GoBackInHistory = () => {
    router.go(-1);
}
</script>

<template>
    <div>
        <button @click="GoBackInHistory">
            Go back
        </button>
    </div>
</template>