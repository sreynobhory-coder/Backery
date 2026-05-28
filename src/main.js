import { createApp } from 'vue'
import { createPinia } from 'pinia'
import './style.css'
import App from './App.vue'
import 'bootstrap-icons/font/bootstrap-icons.css'
import { router } from './Router/Index'

createApp(App).use(createPinia()).use(router).mount('#app')