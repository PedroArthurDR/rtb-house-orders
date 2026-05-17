import { createRouter, createWebHistory } from "vue-router";
import OrdersPage from "../pages/OrdersPage.vue";
import InfoPage from "../pages/InfoPage.vue";

const routes = [
  {
    path: "/",
    component: OrdersPage,
  },
  {
    path: "/info",
    component: InfoPage,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
