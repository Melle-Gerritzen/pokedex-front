import {createApp} from 'vue/dist/vue.esm-bundler';
import {createRouter, createWebHashHistory} from 'vue-router';

// jouw components
import PokemonIndex from './components/pokemon-index.vue'
import PokemonDetail from './components/detailpagina.vue'
import Register from './components/register.vue'
import login from "./components/login.vue";


const routes = [
    {path:'/pokemon', component: PokemonIndex},
     {path:'/pokemon/:id', component: PokemonDetail},
    { path: '/register', component: Register },
    { path: '/login', component: login },
]

const router=createRouter({
    history:createWebHashHistory(),
    routes:routes,
})

// start applicatie met router
const app=createApp({})
app.use(router)
app.mount('#app')