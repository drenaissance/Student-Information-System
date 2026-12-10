import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import HomePage from './pages/HomePage.vue'
import StudentsPage from './pages/StudentsPage.vue'
import AboutPage from './pages/AboutPage.vue'
import './theme.css'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomePage },
    { path: '/students', name: 'students', component: StudentsPage },
    { path: '/about', name: 'about', component: AboutPage },
  ],
})

createApp(App).use(router).mount('#app')
