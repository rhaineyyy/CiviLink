<template>
  <div class="appointments-wrapper">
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

    <!-- Overlay -->
    <div v-if="menuOpen" class="overlay" @click="toggleMenu"></div>

    <!-- Main Content -->
    <main class="appointments-content" @click="closeMenuOnClickOutside">
      <h1>Appointments</h1>
      <p>Manage your scheduled appointments</p>

     

<!-- Add reschedule modal -->
<div v-if="showRescheduleModal" class="modal-overlay">
  <div class="modal">
    <h3>Reschedule Appointment</h3>
    <form @submit.prevent="submitReschedule">
      <label>Record Type</label>
      <select v-model="rescheduleData.record_type" class="input">
        <option>Birth Certificate</option>
        <option>Marriage Certificate</option>
        <option>Death Certificate</option>
      </select>

      <label>Date</label>
      <input type="date" v-model="rescheduleData.appointment_date" class="input" :min="today" />

      <label>Time</label>
      <input type="time" v-model="rescheduleData.appointment_time" class="input" />

      <label>Notes</label>
      <textarea v-model="rescheduleData.notes" placeholder="Notes" class="input textarea"></textarea>

      <div class="modal-actions">
        <button type="button" @click="cancelReschedule" class="btn-cancel">Cancel</button>
        <button type="submit" class="btn-submit">Reschedule</button>
      </div>
    </form>
  </div>
</div>

      <!-- Simple Appointment Form -->
      <div class="appointment-form-container">
        <form @submit.prevent="submitRecord" class="appointment-form">
          <label>Record Type</label>
          <select v-model="record_type" class="input">
            <option>Birth Certificate</option>
            <option>Marriage Certificate</option>
            <option>Death Certificate</option>
          </select>

          <label>Date</label>
          <input type="date" v-model="date" class="input" :min="today" />

          <label>Time</label>
          <input type="time" v-model="time" class="input" />

          <label>Notes</label>
          <textarea v-model="notes" placeholder="Notes" class="input textarea"></textarea>

          <button type="submit" class="submit-btn">Submit Appointment</button>

          <p v-if="formError" class="form-error">{{ formError }}</p>
          <p v-if="formSuccess" class="form-success">{{ formSuccess }}</p>
        </form>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import api from '../services/api';
import AppointmentCard from '../components/AppointmentCard.vue';

// Add these to your existing script
const showRescheduleModal = ref(false);
const rescheduleData = ref({
  record_type: '',
  appointment_date: '',
  appointment_time: '',
  notes: ''
});
const reschedulingId = ref(null);

function rescheduleAppointment(appointment) {
  reschedulingId.value = appointment.id;
  rescheduleData.value = {
    record_type: appointment.record_type,
    appointment_date: appointment.appointment_date,
    appointment_time: appointment.appointment_time,
    notes: appointment.notes
  };
  showRescheduleModal.value = true;
}

function cancelReschedule() {
  showRescheduleModal.value = false;
  rescheduleData.value = {
    record_type: '',
    appointment_date: '',
    appointment_time: '',
    notes: ''
  };
  reschedulingId.value = null;
}

async function submitReschedule() {
  try {
    await api.post('/appointments', rescheduleData.value);
    formSuccess.value = 'Appointment rescheduled successfully!';
    showRescheduleModal.value = false;
    cancelReschedule();
    loadAppointments();
  } catch (e) {
    formError.value = e.response?.data?.message || 'Failed to reschedule appointment';
  }
}

const appointments = ref([]);
const menuOpen = ref(false);
const router = useRouter();

// Form fields
const record_type = ref('Birth');
const date = ref('');
const time = ref('');
const notes = ref('');
const formError = ref('');
const formSuccess = ref('');

// Restrict date to today and future
const today = new Date().toISOString().split('T')[0];

function toggleMenu() {
  menuOpen.value = !menuOpen.value;
}

function closeMenuOnClickOutside() {
  if (menuOpen.value) menuOpen.value = false;
}

async function loadAppointments() {
  try {
    const { data } = await api.get('/appointments');
    appointments.value = data;
  } catch (e) {
    console.error('Failed to load appointments', e);
  }
}

async function submitRecord() {
  formError.value = '';
  formSuccess.value = '';

  // Validation
  if (!record_type.value || !date.value || !time.value) {
    formError.value = 'Please fill in all required fields';
    return;
  }

  try {
    // Send data to API
    await api.post('/appointments', {
      record_type: record_type.value,
      appointment_date: date.value,
      appointment_time: time.value,
      notes: notes.value
    });

    formSuccess.value = 'Appointment scheduled successfully!';
    // Reset form
    record_type.value = 'Birth';
    date.value = '';
    time.value = '';
    notes.value = '';

    loadAppointments();
  } catch (e) {
    formError.value = e.response?.data?.message || 'Failed to schedule appointment';
  }
}

// Initial load
onMounted(loadAppointments);

function logout() {
  localStorage.removeItem('token');
  router.push('/login');
}
</script>

<style scoped>
/* Wrapper */
.appointments-wrapper {
  min-height: 100vh;
  background: linear-gradient(to bottom right, #0b1e39, #102b4e, #193660);
  color: white;
  display: flex;
  position: relative;
}

/* Add to your existing styles */
.appointments-list {
  margin-top: 3rem;
  text-align: left;
}

.appointment-item {
  background: rgba(255,255,255,0.05);
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.appointment-details h3 {
  margin: 0 0 0.5rem 0;
  color: #facc15;
}

.status-pending { color: #facc15; }
.status-approved { color: #34d399; }
.status-rejected { color: #ef4444; }
.status-completed { color: #3b82f6; }

.reschedule-btn {
  background: #3b82f6;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
}

.reschedule-btn:hover {
  background: #2563eb;
}

/* Modal styles */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal {
  background: #1e293b;
  padding: 2rem;
  border-radius: 12px;
  width: 90%;
  max-width: 500px;
}

.modal-actions {
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
}

.btn-cancel {
  background: #6b7280;
  color: white;
  border: none;
  padding: 0.7rem 1.5rem;
  border-radius: 6px;
  cursor: pointer;
  flex: 1;
}

.btn-submit {
  background: #facc15;
  color: #1e1e1e;
  border: none;
  padding: 0.7rem 1.5rem;
  border-radius: 6px;
  cursor: pointer;
  flex: 1;
  font-weight: 600;
}

/* Header & Logo */
.dashboard-header-bar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 80px;
  background: rgba(0,0,0,0.2);
  backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  padding: 0 1rem;
  z-index: 20;
}
.left-header { display:flex; align-items:center; gap:1rem; }
.menu-btn { background:none; border:none; font-size:1.5rem; color:#facc15; cursor:pointer; }
.logo-container { display:flex; align-items:center; gap:0.5rem; }
.logo-circle { width:50px; height:50px; background:linear-gradient(135deg,#1b4f8a,#d4af37); border-radius:50%; display:flex; align-items:center; justify-content:center; border:2px solid rgba(255,255,255,0.3); box-shadow:0 5px 15px rgba(255,215,0,0.4); }
.logo-text { font-size:1.5rem; font-weight:700; color:#1e1e1e; }
.logo-word { font-size:1.5rem; font-weight:700; color:#facc15; }

/* Sidebar */
.sidebar {
  position: fixed;
  top: 60px;
  left: -240px;
  width: 220px;
  height: calc(100% - 60px);
  background: rgba(255,255,255,0.05);
  backdrop-filter: blur(14px);
  border-right: 1px solid rgba(255,255,255,0.2);
  display:flex;
  flex-direction:column;
  padding:1rem;
  transition:left 0.3s ease;
  z-index: 25;
}
.sidebar.open { left: 0; }
.links { display:flex; flex-direction:column; gap:0.5rem; }
.sidebar-link { color:white; text-decoration:none; padding:0.8rem 0.5rem; font-weight:500; border-radius:6px; transition:0.3s; }
.sidebar-link:hover { background: rgba(250,204,21,0.2); color:#facc15; }
.logout-btn { margin-top:auto; padding:0.7rem; background: linear-gradient(135deg,#d4af37,#bfa233); border:none; border-radius:6px; color:#1e1e1e; font-weight:600; cursor:pointer; transition:0.3s; }
.logout-btn:hover { background: linear-gradient(135deg,#bfa233,#a68f20); }

/* Overlay */
.overlay {
  position: fixed;
  top: 60px;
  left:0;
  width:100%;
  height: calc(100% - 60px);
  background: rgba(0,0,0,0.4);
  z-index:15;
}

/* Main Content */
.appointments-content {
  flex:1;
  padding: 80px 2rem 2rem 2rem;
  width:100%;
  text-align:center;
}

/* Form */
.appointment-form-container {
  max-width:600px;
  margin:0 auto 3rem auto;
  background:rgba(255,255,255,0.08);
  backdrop-filter:blur(14px);
  border-radius:16px;
  border:1px solid rgba(255,255,255,0.18);
  padding:2rem;
  box-shadow:0px 15px 30px rgba(0,0,0,0.35);
}
.appointment-form label {
  display:block;
  font-weight:500;
  margin:0.6rem 0 0.3rem;
  text-align:left;
  color:#e3e7ee;
}
.appointment-form .input {
  width:100%;
  padding:0.7rem;
  border-radius:8px;
  border:1px solid rgba(255,255,255,0.25);
  background:rgba(255,255,255,0.17);
  color:white;
  font-size:1rem;
  outline:none;
  margin-bottom:0.8rem;
  transition:0.25s;
}
.appointment-form .input:focus {
  background:rgba(23, 22, 22, 0.28);
  border-color:#d4af37;
  transform:scale(1.01);
}
.appointment-form .textarea { min-height:80px; resize:vertical; }

/* Submit Button */
.submit-btn {
  width:100%;
  padding:0.85rem;
  border-radius:10px;
  border:none;
  background: linear-gradient(135deg,#facc15,#d4af37);
  color: #1e1e1e;
  font-size:1.1rem;
  font-weight:700;
  cursor:pointer;
  margin-top:0.5rem;
  transition: all 0.3s ease;
  box-shadow: 0 5px 15px rgba(0,0,0,0.4);
}
.submit-btn:hover {
  background: linear-gradient(135deg,#d4af37,#facc15);
  transform: scale(1.05);
  box-shadow: 0 8px 20px rgba(0,0,0,0.5);
}
.form-error { color:#ffb3b3; font-weight:500; margin-top:0.5rem; }
.form-success { color:#facc15; font-weight:600; margin-top:0.5rem; }
</style>
