<template>
    <header>
        <h1>Header</h1>
        <nav>
            <NuxtLink to="/">
                Home
            </NuxtLink>
            <NuxtLink to="/profile/">
                Profile
            </NuxtLink>
            <NuxtLink to="/auth/register/">
                Register
            </NuxtLink>
            <NuxtLink to="/auth/login/">
                Login
            </NuxtLink>
        </nav>
        <NavGoBackButton />
    </header>
</template>