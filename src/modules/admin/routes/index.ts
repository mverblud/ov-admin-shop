import isAdminGuard from '@/modules/auth/guards/is-admin.guard'
import isAuthenticatedGuard from '@/modules/auth/guards/is-authenticated.guard'
import type { RouteRecordRaw } from 'vue-router'

export const adminRoutes: RouteRecordRaw = {
  path: '/admin',
  name: 'admin',
  beforeEnter: [isAuthenticatedGuard, isAdminGuard],
  component: () => import('@/modules/admin/layouts/AdminLayout.vue'),
  redirect: { name: 'admin-dashboard' },
  children: [
    {
      path: 'dashboard',
      name: 'admin-dashboard',
      component: () => import('@/modules/admin/views/DashboardView.vue'),
    },
    {
      path: 'products',
      name: 'admin-products',
      component: () => import('@/modules/admin/views/ProductsView.vue'),
    },
    {
      path: 'product/:id',
      name: 'admin-product',
      props: true,
      component: () => import('@/modules/admin/views/ProductView.vue'),
    },
    {
      path: 'categories',
      name: 'admin-categories',
      component: () => import('@/modules/admin/views/CategoriesView.vue'),
    },
    {
      path: 'category/:id',
      name: 'admin-category',
      props: true,
      component: () => import('@/modules/admin/views/CategoryView.vue'),
    },
    {
      path: 'product-brands',
      name: 'admin-product-brands',
      component: () => import('@/modules/admin/views/ProductBrandsView.vue'),
    },
    {
      path: 'product-brand/:id',
      name: 'admin-product-brand',
      props: true,
      component: () => import('@/modules/admin/views/ProductBrandView.vue'),
    },
  ],
}
