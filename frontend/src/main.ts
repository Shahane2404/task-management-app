import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import { router } from './router'
import vuetify from './plugins/vuetify'
import '@/scss/style.scss'
import { PerfectScrollbarPlugin } from 'vue3-perfect-scrollbar'
import VueApexCharts from 'vue3-apexcharts'
import VueTablerIcons from 'vue-tabler-icons'
import print from 'vue3-print-nb';
import { fakeBackend } from '@/utils/helpers/fake-backend'
import { useAuthStore } from '@/stores/auth'

// Create only ONE Pinia instance
const pinia = createPinia()

const app = createApp(App)

fakeBackend()

// Register plugins
app.use(pinia)              // ✅ first register pinia
app.use(router)
app.use(PerfectScrollbarPlugin)
app.use(VueTablerIcons)
app.use(VueApexCharts)
app.use(vuetify)
app.use(print)

// Mount the app
app.mount('#app')

// ✅ After pinia is active, we can safely use stores
const auth = useAuthStore(pinia)
auth.init()

// Export pinia for router guards, etc.
export { pinia }
