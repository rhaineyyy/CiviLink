<template>
  <div class="dashboard-wrapper">
    <!-- Header with logo and menu button -->
    <header class="dashboard-header-bar">
      <div class="left-header">
        <button class="menu-btn" @click="toggleMenu">☰</button>
        <div class="logo-container">
          <div class="logo-circle">
            <span class="logo-text">CL</span>
          </div>
          <span class="logo-word">CiviLink</span>
        </div>
      </div>
    </header>

    <!-- Sidebar menu -->
    <nav :class="['sidebar', { open: menuOpen }]">
      <router-link to="/dashboard" class="sidebar-link">Dashboard</router-link>
      <router-link to="/appointments" class="sidebar-link">My Appointments</router-link>
      <router-link to="/records" class="sidebar-link">Records</router-link>
      <router-link to="/notifications" class="sidebar-link">Notifications</router-link>
      <router-link to="/profile" class="sidebar-link">Profile</router-link>
    </nav>

    <!-- Main Content -->
    <main class="dashboard-content">
      <h1>Welcome, User</h1>
      <p>Your CiviLink Dashboard</p>

      <div class="cards-container">
        <router-link to="/appointments" class="dashboard-card">
          <span class="card-icon">📅</span>
          <span class="card-text">My Appointments</span>
        </router-link>

        <router-link to="/records" class="dashboard-card">
          <span class="card-icon">📄</span>
          <span class="card-text">Records</span>
        </router-link>

        <router-link to="/notifications" class="dashboard-card">
          <span class="card-icon">🔔</span>
          <span class="card-text">Notifications</span>
        </router-link>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const menuOpen = ref(false);
function toggleMenu() {
  menuOpen.value = !menuOpen.value;
}
</script>

<style scoped>
/* Wrapper Background */
.dashboard-wrapper {
  min-height: 100vh;
  display: flex;
  background: linear-gradient(to bottom right, #0b1e39, #102b4e, #193660);
  color: white;
  position: relative;
}

/* Header Bar */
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
  z-index: 10;
  justify-content: flex-start;
}

.left-header {
  display: flex;
  align-items: center;
  gap: 1rem;
}

/* Menu Button */
.menu-btn {
  background: none;
  border: none;
  font-size: 1.5rem;
  color: #facc15;
  cursor: pointer;
}

/* Logo */
.logo-container {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.logo-circle {
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, #1b4f8a, #d4af37);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid rgba(255,255,255,0.3);
  box-shadow: 0 5px 15px rgba(255,215,0,0.4);
}

.logo-text {
  font-size: 1.5rem;
  font-weight: 700;
  color: #1e1e1e;
}

.logo-word {
  font-size: 1.5rem;
  font-weight: 700;
  color: #facc15; /* Yellow/gold text for CiviLink */
}

/* Sidebar */
.sidebar {
  position: fixed;
  top: 60px;
  left: -220px;
  width: 220px;
  height: calc(100% - 60px);
  background: rgba(255,255,255,0.05);
  backdrop-filter: blur(14px);
  border-right: 1px solid rgba(255,255,255,0.2);
  display: flex;
  flex-direction: column;
  padding: 1rem;
  transition: left 0.3s ease;
  z-index: 9;
}

.sidebar.open {
  left: 0;
}

.sidebar-link {
  color: white;
  text-decoration: none;
  padding: 0.8rem 0.5rem;
  font-weight: 500;
  border-radius: 6px;
  transition: 0.3s;
}

.sidebar-link:hover {
  background: rgba(250,204,21,0.2);
  color: #facc15;
}

/* Main Dashboard Content */
.dashboard-content {
  flex: 1;
  padding: 80px 2rem 2rem 2rem;
  width: 100%;
  text-align: center;
}

.dashboard-content h1 {
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 0.3rem;
}

.dashboard-content p {
  color: #cdd3dd;
  font-size: 1rem;
  margin-bottom: 2rem;
}

/* Cards Container */
.cards-container {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 2rem;
}

/* Individual Card */
.dashboard-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 200px;
  height: 140px;
  background: rgba(255,255,255,0.08);
  backdrop-filter: blur(14px);
  border-radius: 16px;
  border: 1px solid rgba(255,255,255,0.18);
  box-shadow: 0px 15px 30px rgba(0,0,0,0.35);
  text-decoration: none;
  color: white;
  transition: 0.3s;
  cursor: pointer;
  position: relative;
}

.dashboard-card:hover {
  transform: scale(1.05);
  box-shadow: 0 20px 40px rgba(0,0,0,0.5);
  border-color: #d4af37;
}

/* Card Icon */
.card-icon {
  font-size: 2.5rem;
  margin-bottom: 0.8rem;
  color: #facc15; /* Yellow/gold accent */
}

/* Card Text */
.card-text {
  font-size: 1.1rem;
  font-weight: 600;
  text-align: center;
}
</style>
