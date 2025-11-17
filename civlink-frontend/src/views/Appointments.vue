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

      <!-- Appointment Form -->
      <div class="appointment-form-container">
        <form @submit.prevent="submitAppointment" class="appointment-form">
          <label>Appointment Title</label>
          <input v-model="title" placeholder="Enter title" class="input" />

          <label>Date</label>
          <input v-model="date" type="date" class="input" :min="today" />

          <label>Time</label>
          <input v-model="time" type="time" class="input" />

          <label>Description</label>
          <textarea v-model="description" placeholder="Optional description" class="input textarea"></textarea>

          <button type="submit" class="submit-btn">Schedule Appointment</button>

          <p v-if="formError" class="form-error">{{ formError }}</p>
          <p v-if="formSuccess" class="form-success">{{ formSuccess }}</p>
        </form>
      </div>

      <!-- Appointment Cards -->
      <div class="appointments-list">
        <AppointmentCard v-for="a in appointments" :key="a.id" :a="a" class="appointment-card" />
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import api from '../services/api';
import AppointmentCard from '../components/AppointmentCard.vue';

const appointments = ref([]);
const menuOpen = ref(false);
const title = ref('');
const date = ref('');
const time = ref('');
const description = ref('');
const formError = ref('');
const formSuccess = ref('');
const router = useRouter();

// Restrict date to today and future
const today = new Date().toISOString().split('T')[0];

function toggleMenu() {
  menuOpen.value = !menuOpen.value;
}

function closeMenuOnClickOutside() {
  if (menuOpen.value) menuOpen.value = false;
}

async function load() {
  const { data } = await api.get('/appointments');
  appointments.value = data;
}

async function submitAppointment() {
  formError.value = '';
  formSuccess.value = '';
  if (!title.value || !date.value || !time.value) {
    formError.value = 'Please fill in all required fields';
    return;
  }

  try {
    await api.post('/appointments', {
      title: title.value,
      date: date.value,
      time: time.value,
      description: description.value
    });
    formSuccess.value = 'Appointment scheduled successfully!';
    title.value = '';
    date.value = '';
    time.value = '';
    description.value = '';
    load();
  } catch (e) {
    formError.value = e.response?.data?.message || 'Failed to schedule appointment';
  }
}

onMounted(load);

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

/* Header & Logo */
.dashboard-header-bar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 60px;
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
  background:rgba(255,255,255,0.28);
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

/* Appointment Cards */
.appointments-list {
  display:flex;
  flex-wrap:wrap;
  justify-content:center;
  gap:1.5rem;
}
.appointment-card {
  width:250px;
  background: rgba(255,255,255,0.08);
  backdrop-filter: blur(14px);
  border-radius:16px;
  border:1px solid rgba(255,255,255,0.18);
  box-shadow:0px 15px 30px rgba(0,0,0,0.35);
  padding:1rem;
  transition:0.3s;
}
.appointment-card:hover {
  transform:scale(1.03);
  border-color:#d4af37;
  box-shadow:0 20px 40px rgba(0,0,0,0.5);
}
</style>
