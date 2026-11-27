<script setup lang="ts">
// Opening /auth on its own goes to the login route
definePageMeta({ redirect: "/auth/login/" });

const route = useRoute();

// /auth/login: the login form is on the right and the green panel covers the left half.
// /auth/register: the register form is on the left and the panel covers the right half.
// The two routes only decide where the panel sits; the covered form is switched off with `inert`.
const registering = computed(() => route.path.startsWith("/auth/register"));

const switchTo = computed(() =>
    registering.value
        ? { title: "Already registered?", label: "Login", to: "/auth/login/" }
        : { title: "New here?", label: "Register", to: "/auth/register/" },
);

// On phones only the form in use is shown; from md up both halves exist and the panel hides one
const half = "flex-col items-center justify-center px-6 pb-6 pt-12 md:pb-12";
</script>

<template>
    <!-- 4rem is the height of the header -->
    <div class="relative overflow-hidden md:grid md:min-h-[calc(100dvh-4rem)] md:grid-cols-2">
        <h1 class="sr-only">Login or register</h1>

        <div :class="[half, registering ? 'flex' : 'hidden md:flex']" :inert="!registering || undefined">
            <AuthRegisterForm />
        </div>

        <div :class="[half, registering ? 'hidden md:flex' : 'flex']" :inert="registering || undefined">
            <AuthLoginForm />
        </div>

        <!-- The panel slides over whichever form is not in use -->
        <div
            class="absolute inset-y-0 left-0 z-10 hidden w-1/2 items-center justify-center bg-primary px-6 text-white md:flex md:motion-safe:transition-transform md:motion-safe:duration-500 md:motion-safe:ease-in-out"
            :class="registering ? 'md:translate-x-full' : ''"
        >
            <div class="max-w-xs text-center">
                <p class="text-3xl font-bold tracking-tight">{{ switchTo.title }}</p>
                <NuxtLink
                    :to="switchTo.to"
                    class="mt-6 inline-flex rounded-md bg-background px-5 py-2.5 text-base font-medium text-primary-hover transition-colors hover:bg-primary-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                    {{ switchTo.label }}
                </NuxtLink>
            </div>
        </div>

        <!-- Phones have no panel, so the way to the other form goes below the one in use -->
        <p class="px-6 pb-12 text-center text-sm text-muted md:hidden">
            {{ switchTo.title }}
            <NuxtLink :to="switchTo.to" class="font-medium text-primary-hover hover:underline">
                {{ switchTo.label }}
            </NuxtLink>
        </p>
    </div>
</template>