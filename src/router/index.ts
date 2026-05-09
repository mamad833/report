import { createRouter, createWebHistory } from 'vue-router'
import LoginPage from '../components/LoginPage.vue'
import AppLayout from '../components/AppLayout.vue'
import DashboardView from '../views/DashboardView.vue'
import ReportsView from '../views/ReportsView.vue'
import ReportCreateView from '../views/ReportCreateView.vue'
import ReportDetailView from '../views/ReportDetailView.vue'
import CategoriesView from '../views/CategoriesView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'login',
      component: LoginPage,
    },
    {
      path: '/app',
      component: AppLayout,
      redirect: '/app/dashboard',
      children: [
        {
          path: 'dashboard',
          name: 'dashboard',
          component: DashboardView,
        },
        {
          path: 'reports',
          name: 'reports',
          component: ReportsView,
        },
        {
          path: 'reports/create',
          name: 'report-create',
          component: ReportCreateView,
        },
        {
          path: 'reports/:id/edit',
          name: 'report-edit',
          component: ReportCreateView,
        },
        {
          path: 'reports/:id',
          name: 'report-detail',
          component: ReportDetailView,
        },
        {
          path: 'categories',
          name: 'categories',
          component: CategoriesView,
        },
      ],
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/',
    },
  ],
})

// navigation guard
router.beforeEach((to) => {
  const token = localStorage.getItem('token')
  if (to.path.startsWith('/app') && !token) {
    return '/'
  }
  if (to.path === '/' && token) {
    return '/app/dashboard'
  }
})

export default router
