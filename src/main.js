import '@fortawesome/fontawesome-free/css/all.min.css'
import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { vReveal } from './composables/useScrollReveal'

const app = createApp(App)
app.use(router)
app.directive('reveal', vReveal)
app.mount('#app')
