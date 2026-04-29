import { createRouter, createWebHistory } from 'vue-router';
import Home from './components/Home.vue';
import Entry from './components/Entry.vue';
import Edit from './components/Edit.vue';

const routes = [
  { path: '/', component: Home },
  { path: '/new', component: Entry },
  { path: '/edit/:id', component: Edit },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
