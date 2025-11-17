<template>
  <div class="records-wrapper" @click="closeMenuOnClickOutside">
    <!-- Header -->
    <header class="dashboard-header-bar">
      <div class="left-header">
        <button class="menu-btn" @click.stop="toggleMenu">☰</button>
        <div class="logo-container">
          <div class="logo-circle">
            <span class="logo-text">CL</span>
          </div>
          <span class="logo-word">CiviLink</span>
        </div>
      </div>
    </header>

    <!-- Sidebar -->
    <nav :class="['sidebar', { open: menuOpen }]" @click.stop>
      <div class="links">
        <router-link to="/dashboard" class="sidebar-link">Dashboard</router-link>
        <router-link to="/appointments" class="sidebar-link">Appointments</router-link>
        <router-link to="/records" class="sidebar-link">Records</router-link>
        <router-link to="/notifications" class="sidebar-link">Notifications</router-link>
        <router-link to="/profile" class="sidebar-link">Profile</router-link>
      </div>
      <button class="logout-btn" @click="logout">Logout</button>
    </nav>

    <!-- Main Content -->
    <main class="records-content">
      <h1>Records Status</h1>
      <p>All submitted appointments and their current status</p>

      <div class="records-table-container">
        <table class="records-table">
          <thead>
            <tr>
              <th>Title / Type</th>
              <th>Date</th>
              <th>Time</th>
              <th>Description / Notes</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="record in appointments" :key="record.id">
              <td>{{ record.title || record.record_type }}</td>
              <td>{{ record.date || record.appointment_date }}</td>
              <td>{{ record.time || record.appointment_time }}</td>
              <td>{{ record.description || record.notes || '-' }}</td>
              <td>
                <span 
                  :class="{
                    'status-pending': record.status === 'Pending',
                    'status-processing': record.status === 'Processing',
                    'status-completed': record.status === 'Completed'
                  }">
                  {{ record.status || 'Pending' }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import api from '../services/api';

const menuOpen = ref(false);
const router = useRouter();
const appointments = ref([]);

// Sidebar toggle
function toggleMenu() {
  menuOpen.value = !menuOpen.value;
}

function closeMenuOnClickOutside() {
  if (menuOpen.value) menuOpen.value = false;
}

function logout() {
  localStorage.removeItem('token');
  router.push('/login');
}

// Load appointments
async function loadAppointments() {
  try {
    const { data } = await api.get('/appointments');
    appointments.value = data;
  } catch (e) {
    console.error('Failed to load appointments', e);
  }
}

onMounted(loadAppointments);
</script>

<style scoped>
.records-wrapper {
  min-height: 100vh;
  background: linear-gradient(to bottom right, #0b1e39, #102b4e, #193660);
  color: white;
  display: flex;
  position: relative;
}

/* Header & Logo */
.dashboard-header-bar {
  position: fixed;
  top: 0; left: 0; width: 100%; height: 60px;
  background: rgba(0,0,0,0.2); backdrop-filter: blur(10px);
  display: flex; align-items: center; padding: 0 1rem; z-index: 10;
}
.left-header { display:flex; align-items:center; gap:1rem; }
.menu-btn { background:none; border:none; font-size:1.5rem; color:#facc15; cursor:pointer; }
.logo-container { display:flex; align-items:center; gap:0.5rem; }
.logo-circle { width:50px;height:50px; background:linear-gradient(135deg,#1b4f8a,#d4af37); border-radius:50%; display:flex; align-items:center; justify-content:center; border:2px solid rgba(255,255,255,0.3); box-shadow:0 5px 15px rgba(255,215,0,0.4); }
.logo-text { font-size:1.5rem;font-weight:700;color:#1e1e1e; }
.logo-word { font-size:1.5rem;font-weight:700;color:#facc15; }

/* Sidebar */
.sidebar {
  position: fixed;
  top: 60px;
  left: -250px;
  width: 220px;
  height: calc(100% - 60px);
  background: rgba(255,255,255,0.05);
  backdrop-filter: blur(14px);
  border-right: 1px solid rgba(255,255,255,0.2);
  display:flex;
  flex-direction: column;
  padding:1rem;
  transition: left 0.3s ease;
  z-index: 9;
}
.sidebar.open { left: 0; }

.links { display: flex; flex-direction: column; gap: 0.5rem; }
.sidebar-link { color:white; text-decoration:none; padding:0.8rem 0.5rem; font-weight:500; border-radius:6px; transition:0.3s; }
.sidebar-link:hover { background: rgba(250,204,21,0.2); color:#facc15; }

.logout-btn { 
  margin-top:auto; 
  padding:0.7rem; 
  background: linear-gradient(135deg,#d4af37,#bfa233); 
  border:none; 
  border-radius:6px; 
  color:#1e1e1e; 
  font-weight:600; 
  cursor:pointer; 
  transition:0.3s; 
}
.logout-btn:hover { background: linear-gradient(135deg,#bfa233,#a68f20); }

/* Main Content */
.records-content { flex:1; padding:80px 2rem 2rem 2rem; width:100%; text-align:center; }
.records-content h1 { font-size:2rem; font-weight:700; margin-bottom:0.3rem; }
.records-content p { color:#cdd3dd; font-size:1rem; margin-bottom:2rem; }

/* Table */
.records-table-container { overflow-x: auto; }

.records-table {
  width: 100%;
  border-collapse: collapse;
  background: rgba(255,255,255,0.08);
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 5px 15px rgba(0,0,0,0.3);
}

.records-table th,
.records-table td {
  padding: 0.8rem 1rem;
  text-align: left;
  border-bottom: 1px solid rgba(255,255,255,0.15);
}

.records-table th {
  background: rgba(255,255,255,0.12);
  color: #facc15;
  font-weight: 600;
}

.records-table tr:hover {
  background: rgba(250,204,21,0.1);
}

.records-table td {
  color: #e3e7ee;
  font-weight: 500;
}

/* Status styles */
.status-pending { color: #facc15; font-weight: 600; }
.status-processing { color: #1ec5e5; font-weight: 600; }
.status-completed { color: #34d399; font-weight: 600; }
</style>
