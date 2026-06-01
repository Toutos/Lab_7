import { createRouter, createWebHistory } from 'vue-router';

const routes = [
  {
    path: '/',
    name: 'latest',
    component: () => import('../views/LastNews.vue'),
    meta: { title: 'Последние новости' },
  },
  {
    path: '/popular',
    name: 'popular',
    component: () => import('../views/MostViewed.vue'),
    meta: { title: 'Самые просматриваемые' },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
