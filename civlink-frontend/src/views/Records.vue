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
      <h1>Records</h1>
      <p>View and manage your documents and records</p>

      <div class="records-list">
        <RecordList />
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import RecordList from '../components/RecordList.vue';

const menuOpen = ref(false);
const router = useRouter();

function toggleMenu() {
  menuOpen.value = !menuOpen.value;
}

// Close sidebar when clicking outside
function closeMenuOnClickOutside(event) {
  if (menuOpen.value) menuOpen.value = false;
}

function logout() {
  localStorage.removeItem('token');
  router.push('/login');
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
  left: -250px; /* hide by default */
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

.links {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.sidebar-link {
  color:white; text-decoration:none; padding:0.8rem 0.5rem; font-weight:500; border-radius:6px; transition:0.3s;
}
.sidebar-link:hover { background: rgba(250,204,21,0.2); color:#facc15; }

/* Keep logout at bottom */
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

/* Records List */
.records-list {
  display:flex;
  flex-wrap:wrap;
  justify-content:center;
  gap:1.5rem;
}
.record-card {
  width:250px;
  background: rgba(255,255,255,0.08);
  backdrop-filter: blur(14px);
  border-radius:16px;
  border:1px solid rgba(255,255,255,0.18);
  box-shadow:0px 15px 30px rgba(0,0,0,0.35);
  padding:1rem;
  transition:0.3s;
}
.record-card:hover {
  transform:scale(1.03);
  border-color:#d4af37;
  box-shadow:0 20px 40px rgba(0,0,0,0.5);
}
</style>
