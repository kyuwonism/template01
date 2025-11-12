export default defineNuxtConfig({
  devtools: { enabled: true },
  /*typescript: {
    shim: false,
    typeCheck: true,
  },*/
  css: ['~/assets/quasar-variables.sass'],
  modules: ['nuxt-quasar-ui'],
  quasar: {
    plugins: ['Notify'],
    config: {
      notify: {
        position: 'top-right',
      },
    },
  },
  routeRules: {
    '/': { redirect: { to: '/common/', statusCode: 301 } },
  },
});
