console.log('[quasar-plugin] before')

import { Quasar, Dialog, Notify } from 'quasar'
import quasarLang from 'quasar/lang/ko-KR'
import quasarIconSet from 'quasar/icon-set/material-icons'

export default defineNuxtPlugin((nuxtApp) => {
  console.log('[quasar-plugin] install')
  nuxtApp.vueApp.use(Quasar, {
    plugins: { Dialog, Notify },
    lang: quasarLang,
    iconSet: quasarIconSet,
  })
})