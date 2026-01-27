import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createRouter, createWebHistory } from 'vue-router'
import './style.css'
import App from './App.vue'
import Home from './views/Home.vue'
import SearchResults from './views/SearchResults.vue'
import CharacterDetails from './views/CharacterDetails.vue'

const router = createRouter({
    history: createWebHistory(),
    routes: [
        { path: '/', component: Home },
        { path: '/search', component: SearchResults },
        { path: '/character/:id', component: CharacterDetails }
    ]
})

const app = createApp(App)
app.use(createPinia())
app.use(router)
app.mount('#app')

// MSW setup
if (import.meta.env.DEV) {
    import('./mocks/browser').then(({ worker }) => {
        worker.start()
    })
}
