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

      <!-- Add this section after the form in your template -->
      <div class="appointments-list">
        <h2>Your Appointments</h2>
        <div v-for="appointment in appointments" :key="appointment.id" class="appointment-item">
          <div class="appointment-details">
            <h3>{{ appointment.record_type }}</h3>
            <p>Date: {{ appointment.appointment_date }} | Time: {{ appointment.appointment_time }}</p>
            <p>Notes: {{ appointment.notes || 'None' }}</p>
            <p>Status: 
              <span :class="`status-${appointment.status}`">
                {{ appointment.status }}
              </span>
            </p>
          </div>
          <div class="appointment-actions">
            <button 
              v-if="appointment.status === 'pending'" 
              @click="rescheduleAppointment(appointment)"
              class="reschedule-btn"
            >
              Reschedule
            </button>
            <button 
              v-if="appointment.status === 'rejected'" 
              @click="rescheduleAppointment(appointment)"
              class="reschedule-btn"
            >
              Reschedule
            </button>
          </div>
        </div>
      </div>
    </main>

    <!-- Add reschedule modal -->
    <div v-if="showRescheduleModal" class="modal-overlay" @click="cancelReschedule">
      <div class="modal" @click.stop>
        <h3>Reschedule Appointment</h3>
        <form @submit.prevent="submitReschedule">
          <label>Record Type</label>
          <select v-model="rescheduleData.record_type" class="input" required>
            <option value="Birth Certificate">Birth Certificate</option>
            <option value="Marriage Certificate">Marriage Certificate</option>
            <option value="Death Certificate">Death Certificate</option>
          </select>

          <label>Date</label>
          <input type="date" v-model="rescheduleData.appointment_date" class="input" :min="today" required />

          <label>Time</label>
          <input type="time" v-model="rescheduleData.appointment_time" class="input" required />

          <label>Notes</label>
          <textarea v-model="rescheduleData.notes" placeholder="Notes" class="input textarea"></textarea>

          <div class="modal-actions">
            <button type="button" @click="cancelReschedule" class="btn-cancel">Cancel</button>
            <button type="submit" class="btn-submit">Reschedule</button>
          </div>
        </form>
        
        <!-- Add success/error messages -->
        <p v-if="formError" class="form-error">{{ formError }}</p>
        <p v-if="formSuccess" class="form-success">{{ formSuccess }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { useRouter } from 'vue-router';
import api from '../services/api';

const menuOpen = ref(false);
const router = useRouter();
const appointments = ref([]);

// Add these to your existing script
const showRescheduleModal = ref(false);
const rescheduleData = ref({
  record_type: '',
  appointment_date: '',
  appointment_time: '',
  notes: ''
});
const reschedulingId = ref(null);
const formError = ref('');
const formSuccess = ref('');

// Get today's date for date validation
const today = computed(() => {
  return new Date().toISOString().split('T')[0];
});

function rescheduleAppointment(appointment) {
  reschedulingId.value = appointment.id;
  rescheduleData.value = {
    record_type: appointment.record_type,
    appointment_date: appointment.appointment_date,
    appointment_time: appointment.appointment_time,
    notes: appointment.notes
  };
  showRescheduleModal.value = true;
  formError.value = '';
  formSuccess.value = '';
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
  formError.value = '';
  formSuccess.value = '';
}

async function submitReschedule() {
  try {
    // Validate form
    if (!rescheduleData.value.record_type || !rescheduleData.value.appointment_date || !rescheduleData.value.appointment_time) {
      formError.value = 'Please fill in all required fields';
      return;
    }

    // Validate date is not in the past
    const selectedDate = new Date(rescheduleData.value.appointment_date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (selectedDate < today) {
      formError.value = 'Please select a future date';
      return;
    }

    // Create new appointment
    await api.post('/appointments', {
      record_type: rescheduleData.value.record_type,
      appointment_date: rescheduleData.value.appointment_date,
      appointment_time: rescheduleData.value.appointment_time,
      notes: rescheduleData.value.notes
    });

    formSuccess.value = 'Appointment rescheduled successfully!';
    
    // Reload appointments after a short delay
    setTimeout(() => {
      showRescheduleModal.value = false;
      cancelReschedule();
      loadAppointments();
    }, 1500);
    
  } catch (e) {
    formError.value = e.response?.data?.message || 'Failed to reschedule appointment';
    console.error('Reschedule error:', e);
  }
}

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

/* Add to your existing styles */
.appointments-list {
  margin-top: 3rem;
  text-align: left;
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
}

.appointment-item {
  background: rgba(255,255,255,0.05);
  border-radius: 8px;
  padding: 1.5rem;
  margin-bottom: 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border: 1px solid rgba(255,255,255,0.1);
  transition: all 0.3s ease;
}

.appointment-item:hover {
  background: rgba(255,255,255,0.08);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.2);
}

.appointment-details h3 {
  margin: 0 0 0.5rem 0;
  color: #facc15;
  font-size: 1.2rem;
}

.appointment-details p {
  margin: 0.3rem 0;
  color: #e3e7ee;
}

.status-pending { 
  color: #facc15; 
  font-weight: 600;
  background: rgba(250, 204, 21, 0.1);
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
}
.status-approved { 
  color: #34d399; 
  font-weight: 600;
  background: rgba(52, 211, 153, 0.1);
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
}
.status-rejected { 
  color: #ef4444; 
  font-weight: 600;
  background: rgba(239, 68, 68, 0.1);
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
}
.status-completed { 
  color: #3b82f6; 
  font-weight: 600;
  background: rgba(59, 130, 246, 0.1);
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
}

.reschedule-btn {
  background: #3b82f6;
  color: white;
  border: none;
  padding: 0.7rem 1.2rem;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s ease;
  min-width: 120px;
}

.reschedule-btn:hover {
  background: #2563eb;
  transform: scale(1.05);
  box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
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
  backdrop-filter: blur(4px);
}

.modal {
  background: #1e293b;
  padding: 2rem;
  border-radius: 12px;
  width: 90%;
  max-width: 500px;
  border: 1px solid rgba(255,255,255,0.1);
  box-shadow: 0 20px 40px rgba(0,0,0,0.5);
}

.modal h3 {
  color: #facc15;
  margin-bottom: 1.5rem;
  text-align: center;
  font-size: 1.5rem;
}

.modal label {
  display: block;
  font-weight: 500;
  margin: 0.8rem 0 0.3rem;
  text-align: left;
  color: #e3e7ee;
}

.modal .input {
  width: 100%;
  padding: 0.7rem;
  border-radius: 8px;
  border: 1px solid rgba(255,255,255,0.25);
  background: rgba(255,255,255,0.17);
  color: white;
  font-size: 1rem;
  outline: none;
  margin-bottom: 0.8rem;
  transition: 0.25s;
  box-sizing: border-box;
}

.modal .input:focus {
  background: rgba(255,255,255,0.22);
  border-color: #facc15;
  transform: scale(1.01);
}

.modal .textarea {
  min-height: 80px; 
  resize: vertical;
}

.modal-actions {
  display: flex;
  gap: 1rem;
  margin-top: 1.5rem;
}

.btn-cancel {
  background: #6b7280;
  color: white;
  border: none;
  padding: 0.7rem 1.5rem;
  border-radius: 6px;
  cursor: pointer;
  flex: 1;
  font-weight: 600;
  transition: all 0.3s ease;
}

.btn-cancel:hover {
  background: #4b5563;
  transform: scale(1.02);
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
  transition: all 0.3s ease;
}

.btn-submit:hover {
  background: #eab308;
  transform: scale(1.02);
}

.form-error {
  color: #ef4444;
  font-weight: 500;
  margin-top: 1rem;
  text-align: center;
  background: rgba(239, 68, 68, 0.1);
  padding: 0.5rem;
  border-radius: 4px;
  border: 1px solid rgba(239, 68, 68, 0.3);
}

.form-success {
  color: #34d399;
  font-weight: 500;
  margin-top: 1rem;
  text-align: center;
  background: rgba(52, 211, 153, 0.1);
  padding: 0.5rem;
  border-radius: 4px;
  border: 1px solid rgba(52, 211, 153, 0.3);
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

/* Empty state */
.appointments-list:empty::before {
  content: "No appointments found.";
  color: #9ca3af;
  font-style: italic;
  display: block;
  text-align: center;
  margin-top: 2rem;
}
</style>