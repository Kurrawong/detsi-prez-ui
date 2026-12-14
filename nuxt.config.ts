import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    compatibilityDate: "2024-04-03",
    devtools: { enabled: true },
    modules: [
      "shadcn-nuxt",
    ],
    extends: [
        "prez-ui"
    ],
    vite: {
        plugins: [tailwindcss()],
    },
    shadcn: {
        prefix: "",
        componentDir: "./app/components/ui"
    },

});