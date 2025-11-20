import { createRouter, createWebHistory } from 'vue-router';
import Home from '../views/Home.vue';
import Login from '../views/Login.vue';
import Register from '../views/Register.vue';
import DashboardUser from '../views/DashboardUser.vue';
import DashboardAdmin from '../views/DashboardAdmin.vue';
import Appointments from '../views/Appointments.vue';
import Records from '../views/Records.vue';
import Notifications from '../views/Notifications.vue';

const routes = [
  { path: '/', component: Home },
  { path: '/login', component: Login },
  { path: '/register', component: Register },
  { path: '/dashboard', component: DashboardUser, meta: { auth: true } },
  { path: '/admin', component: DashboardAdmin, meta: { auth: true, admin: true } },
  { path: '/appointments', component: Appointments, meta: { auth: true } },
  { path: '/records', component: Records, meta: { auth: true } },
  { path: '/notifications', component: Notifications, meta: { auth: true } },
  {
  path: '/admin',
  name: 'AdminDashboard',
  component: DashboardAdmin,
  meta: { requiresAuth: true, requiresAdmin: true }
}
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
