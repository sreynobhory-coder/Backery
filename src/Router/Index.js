import { createRouter, createWebHistory } from 'vue-router'
import Home from '../components/Home.vue'
import Menu from '../components/Menu.vue'
import AboutUs from '../components/AboutUs.vue'
import Contact from '../components/Contact.vue'

const routes = [
    {
        path: '/',
        name: 'Home',
        component: Home
    },
    {
        path: '/Menu',
        name: 'Menu',
        component: Menu
    },
    {
        path: '/AboutUs',
        name: 'AboutUs',
        component: AboutUs
    },
    {
        path: '/Contact',
        name: 'Contact',
        component: Contact
    }
]

export const router = createRouter({
    history: createWebHistory(),
    routes
})