import { nextTick } from 'vue';
import { createRouter, createWebHistory } from 'vue-router';
import { user, authReady } from '../store.js';
import HomePage from '../pages/HomePage.vue';
import ProductsPage from '../pages/ProductsPage.vue';
import ProductDetailPage from '../pages/ProductDetailPage.vue';
import CartPage from '../pages/CartPage.vue';
import AboutPage from '../pages/AboutPage.vue';
import LoginPage from '../pages/LoginPage.vue';
import AdminPage from '../pages/AdminPage.vue';

const routes = [
  { path: '/', component: HomePage },
  { path: '/products', component: ProductsPage },
  { path: '/product/:id', component: ProductDetailPage },
  { path: '/cart', component: CartPage },
  { path: '/about', component: AboutPage },
  { path: '/login', component: LoginPage },
  { path: '/admin', component: AdminPage, meta: { requiresLogin: true } },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach(async (to) => {
  await authReady;
  if (to.meta.requiresLogin && !user.value) {
    return '/login';
  }
});

router.afterEach(async (to, from) => {
  if (from.matched.length === 0) return;
  await nextTick();
  document.querySelector('main h1')?.focus();
});

export default router;