<script setup lang="ts">
const { user } = useUsers();
const route = useRoute();

// A link is current on its own page and on the pages that belong to it
const links = computed(() => [
    { to: "/", label: "Home", current: route.path === "/" || route.path.startsWith("/event-") },
    { to: "/organizations", label: "Orgs", current: route.path.startsWith("/organization") },
    user.value
        ? { to: "/profile/", label: "Profile", current: route.path.startsWith("/profile") }
        : { to: "/auth/login/", label: "Login / Register", current: route.path.startsWith("/auth") },
]);

const link = "rounded-md px-3 py-2 text-lg font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:px-4";
const active = "bg-primary-light text-primary-hover";
const inactive = "text-muted hover:bg-surface hover:text-text";
</script>

<template>
    <header class="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
        <nav aria-label="Main" class="mx-auto flex h-16 max-w-6xl items-center justify-evenly px-4">
            <NuxtLink
                v-for="item in links"
                :key="item.to"
                :to="item.to"
                :class="[link, item.current ? active : inactive]"
                :aria-current="item.current ? 'page' : undefined"
            >
                {{ item.label }}
            </NuxtLink>
        </nav>
    </header>
</template>