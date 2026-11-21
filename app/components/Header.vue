<script setup lang="ts">
const { user } = useUsers();

// Shared class strings so the four nav links stay identical
const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";
const navLink = `rounded-md px-2.5 py-1.5 text-sm font-medium transition-colors sm:px-3 ${focus}`;
const navActive = "bg-primary-light text-primary-hover";
const navInactive = "text-muted hover:bg-surface hover:text-text";
const ctaLink = `rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-primary-hover sm:px-3.5 ${focus}`;
</script>

<template>
    <header class="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
        <div class="mx-auto flex h-14 max-w-6xl items-center gap-1 px-4">
            <ULink
                to="/"
                raw
                class="mr-2 rounded-md text-xl font-bold tracking-tight text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:mr-6"
            >
                QDR
            </ULink>

            <nav class="flex items-center gap-1" aria-label="Main">
                <ULink to="/" exact raw :class="navLink" :active-class="navActive" :inactive-class="navInactive">
                    Home
                </ULink>
                <ULink to="/organizations" raw :class="navLink" :active-class="navActive" :inactive-class="navInactive">
                    Orgs
                </ULink>
            </nav>

            <div class="ml-auto flex items-center gap-1">
                <template v-if="user == null">
                    <ULink to="/auth/login/" raw :class="navLink" :active-class="navActive" :inactive-class="navInactive">
                        Login
                    </ULink>
                    <ULink to="/auth/register/" raw :class="ctaLink">
                        Register
                    </ULink>
                </template>
                <ULink v-else to="/profile/" raw :class="navLink" :active-class="navActive" :inactive-class="navInactive">
                    Profile
                </ULink>
            </div>
        </div>
    </header>
</template>