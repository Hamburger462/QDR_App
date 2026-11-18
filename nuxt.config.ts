// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },

  runtimeConfig: {
    public: {
      // apiUrl: "http://localhost:5087",
      apiUrl: "https://localhost:7004"
    }
  },

  modules: ['@nuxt/ui'],
  css: ["~/assets/css/main.css"],

  fonts:{
    provider: "local"
  }
})