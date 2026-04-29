import { createRouter, createWebHistory } from "vue-router"

const routes = [
  {
    path: "/",
    component: () => import("../views/Home.vue")
  },
  {
    path: "/products",
    component: () => import("../views/Products.vue")
  },
  {
    path: "/cart",
    component: () => import("../views/Cart.vue")
  },
  {
    path: "/login",
    component: () => import("../views/Login.vue")
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router