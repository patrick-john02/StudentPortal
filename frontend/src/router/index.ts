import { createRouter, createWebHistory, type RouteRecordRaw } from "vue-router"

const routes: Array<RouteRecordRaw> = [
  {
    path: "/",
    name: "LandingPage",
    component: () => import("@/pages/LandingPage.vue"),
  },
  {
    path: "/register",
    name: "RegisterPage",
    component: () => import("@/pages/RegisterPage.vue"),
  },
  {
    path: "/login",
    name: "Login",
    component: () => import("@/pages/Login.vue"),
  },
  {
    path: "/dashboard",
    name: "Dashboard",
    component: () => import("@/pages/DashboardPage.vue"), // yung ginawa mong dashboard
  },
  {
    path: "/courses",
    name: "Courses",
    component: () => import("@/pages/Courses.vue"), 
  },
    {
    path: "/grades",
    name: "Grades",
    component: () => import("@/pages/Grades.vue"), 
  },
   {
    path: "/attendance",
    name: "Attendance",
    component: () => import("@/pages/Attendance.vue"), 
  },
   {
    path: "/announcements",
    name: "Anouncement",
    component: () => import("@/pages/Announcements.vue"), 
  },
  
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router
