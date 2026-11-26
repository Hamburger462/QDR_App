<script setup lang="ts">
// Opening /auth on its own goes to the login route
definePageMeta({ redirect: "/auth/login/" });
</script>

<template>
    <!-- 4rem is the height of the header -->
    <div class="md:grid md:min-h-[calc(100dvh-4rem)] md:grid-cols-2">
        <h1 class="sr-only">Login or register</h1>

        <!-- Login comes first in the markup, so it is first on phones and in the tab order.
             From md up it moves to the right-hand half. -->
        <div class="flex items-center justify-center bg-background px-6 py-12 md:order-last">
            <AuthLoginForm />
        </div>

        <div class="flex items-center justify-center bg-surface px-6 py-12">
            <AuthRegisterForm />
        </div>
    </div>
</template>