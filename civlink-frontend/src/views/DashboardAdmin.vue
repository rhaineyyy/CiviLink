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
        <router-link to="/admin" class="sidebar-link">Dashboard</router-link>
        <router-link to="/appointments" class="sidebar-link">Appointments</router-link>
        <router-link to="/records" class="sidebar-link">Records</router-link>
        <router-link to="/notifications" class="sidebar-link">Notifications</router-link>
        <router-link to="/profile" class="sidebar-link">Profile</router-link>
      </div>
      <button class="logout-btn" @click="logout">Logout</button>
    </nav>

    <!-- Main Content -->
    <main class="records-content">
      <h1>Admin Dashboard</h1>
      <p>Manage all user appointments</p>

      <div class="tabs">
        <button 
          :class="['tab', { active: activeTab === 'pending' }]" 
          @click="activeTab = 'pending'"
        >
          Pending ({{ pendingAppointments.length }})
        </button>
        <button 
          :class="['tab', { active: activeTab === 'approved' }]" 
          @click="activeTab = 'approved'"
        >
          Approved
        </button>
        <button 
          :class="['tab', { active: activeTab === 'rejected' }]" 
          @click="activeTab = 'rejected'"
        >
          Rejected
        </button>
        <button 
          :class="['tab', { active: activeTab === 'all' }]" 
          @click="activeTab = 'all'"
        >
          All Appointments
        </button>
      </div>

      <div class="records-table-container">
        <table class="records-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Record Type</th>
              <th>Date</th>
              <th>Time</th>
              <th>Notes</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            <tr
              v-for="appointment in filteredAppointments"
              :key="appointment.id"
            >
              <td>
                <div class="user-info">
                  <strong>{{ appointment.user_name }}</strong>
                  <small>{{ appointment.user_email }}</small>
                </div>
              </td>
              <td>{{ appointment.record_type }}</td>
              <td>{{ formatDate(appointment.appointment_date) }}</td>
              <td>{{ formatTime(appointment.appointment_time) }}</td>
              <td>{{ appointment.notes || '-' }}</td>
              <td>
                <span
                  :class="{
                    'status-pending': appointment.status === 'pending',
                    'status-approved': appointment.status === 'approved',
                    'status-rejected': appointment.status === 'rejected',
                    'status-completed': appointment.status === 'completed'
                  }"
                >
                  {{ appointment.status || 'pending' }}
                </span>
              </td>
              <td class="actions-col">
                <template v-if="appointment.status === 'pending'">
                  <button
                    class="action-btn approve-btn"
                    @click="updateStatus(appointment.id, 'approved')"
                  >
                    Approve
                  </button>
                  <button
                    class="action-btn reject-btn"
                    @click="updateStatus(appointment.id, 'rejected')"
                  >
                    Reject
                  </button>
                </template>
                <template v-else>
                  <span class="no-actions">No actions</span>
                </template>
              </td>
            </tr>

            <tr v-if="!filteredAppointments.length">
              <td colspan="7" style="text-align:center; padding:1rem;">
                No appointments found.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import api from '../services/api';

const menuOpen = ref(false);
const activeTab = ref('pending');
const router = useRouter();
const appointments = ref([]);

// Sidebar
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

// Format helpers
function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString();
}

function formatTime(timeString) {
  if (!timeString) return '-';
  return new Date(`2000-01-01T${timeString}`).toLocaleTimeString([], { 
    hour: '2-digit', 
    minute: '2-digit' 
  });
}

// Load all appointments for admin
async function loadAppointments() {
  try {
    const { data } = await api.get('/appointments/all');
    appointments.value = data;
  } catch (e) {
    console.error('Failed to load appointments', e);
    alert('Failed to load appointments');
  }
}

onMounted(loadAppointments);

// Filter appointments based on active tab
const filteredAppointments = computed(() => {
  switch (activeTab.value) {
    case 'pending':
      return appointments.value.filter(app => app.status === 'pending');
    case 'approved':
      return appointments.value.filter(app => app.status === 'approved');
    case 'rejected':
      return appointments.value.filter(app => app.status === 'rejected');
    case 'all':
      return appointments.value;
    default:
      return appointments.value;
  }
});

const pendingAppointments = computed(() => 
  appointments.value.filter(app => app.status === 'pending')
);

// Update appointment status
async function updateStatus(id, status) {
  try {
    await api.patch(`/appointments/${id}/status`, { status });
    
    // Update local state
    const index = appointments.value.findIndex((a) => a.id === id);
    if (index !== -1) {
      appointments.value[index].status = status;
    }
    
    alert(`Appointment #${id} has been ${status}`);
  } catch (e) {
    console.error('Failed to update status', e);
    alert('Failed to update status. Please try again.');
  }
}
</script>

<style scoped>
.records-wrapper {
  min-height: 100vh;
  background: linear-gradient(to bottom right, #0b1e39, #102b4e, #193660);
  color: white;
  display: flex;
  position: relative;
}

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

.records-content {
  flex:1; padding:80px 2rem 2rem 2rem; width:100%; text-align:center;
}
.records-content h1 { font-size:2rem; font-weight:700; margin-bottom:0.3rem; }
.records-content p { color:#cdd3dd; font-size:1rem; margin-bottom:2rem; }

/* Tabs */
.tabs {
  display: flex;
  justify-content: center;
  margin-bottom: 2rem;
  gap: 0.5rem;
}

.tab {
  padding: 0.7rem 1.5rem;
  border: none;
  background: rgba(255,255,255,0.1);
  color: #cdd3dd;
  border-radius: 8px;
  cursor: pointer;
  transition: 0.3s;
}

.tab.active {
  background: #facc15;
  color: #1e1e1e;
  font-weight: 600;
}

.tab:hover:not(.active) {
  background: rgba(255,255,255,0.2);
}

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

/* User info */
.user-info {
  display: flex;
  flex-direction: column;
}

.user-info small {
  color: #9ca3af;
  font-size: 0.8rem;
}

/* Status styles */
.status-pending { color: #facc15; font-weight: 600; }
.status-approved { color: #34d399; font-weight: 600; }
.status-rejected { color: #ef4444; font-weight: 600; }
.status-completed { color: #3b82f6; font-weight: 600; }

/* Buttons for actions */
.actions-col {
  display: flex;
  gap: 0.4rem;
}

.action-btn {
  padding: 0.4rem 0.8rem;
  border: none;
  border-radius: 4px;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: 0.3s;
}

.approve-btn {
  background: #22c55e;
  color: #0b1120;
}

.approve-btn:hover {
  background: #16a34a;
}

.reject-btn {
  background: #ef4444;
  color: #f9fafb;
}

.reject-btn:hover {
  background: #dc2626;
}

.no-actions {
  color: #9ca3af;
  font-style: italic;
}
</style>