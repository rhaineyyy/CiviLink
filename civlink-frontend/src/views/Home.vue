<template>
  <div class="home-wrapper">
    <!-- Soft background accents -->
    <div class="accent accent-top"></div>
    <div class="accent accent-bottom"></div>

    <!-- Main Home Card -->
    <div class="home-card">

      <!-- LOGO -->
      <div class="logo">
        <span>CL</span>
      </div>

      <h1 class="title">Welcome to CiviLink</h1>
      <p class="subtitle">A modern appointment & record management system for public service.</p>

      <div class="divider"></div>

      <p class="description">
        CiviLink ensures fast, secure, and transparent transactions between citizens and local government offices.
        Access your records, book appointments, and manage services with ease.
      </p>

      <!-- Buttons -->
      <div class="buttons">
        <router-link to="/login" class="btn">Login</router-link>
        <router-link to="/register" class="btn-outline">Register</router-link>
      </div>

    </div>
  </div>
</template>

<script setup>
</script>

<style scoped>
/* Background wrapper */
.home-wrapper {
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(to bottom right, #0f172a, #1e293b, #334155);
  position: relative;
  overflow: hidden;
  padding: 1rem;
}

/* Soft glow background circles */
.accent {
  position: absolute;
  width: 450px;
  height: 450px;
  border-radius: 50%;
  filter: blur(110px);
  opacity: 0.17;
}

.accent-top {
  top: -140px;
  left: -130px;
  background: #3b82f6;
}

.accent-bottom {
  bottom: -150px;
  right: -130px;
  background: #64748b;
}

/* Main card */
.home-card {
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(14px);
  border: 1px solid rgba(255, 255, 255, 0.15);
  padding: 3.3rem 2.8rem;
  width: 510px;
  border-radius: 20px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.35);
  animation: fadeIn 0.8s ease-out;
  position: relative;
  text-align: center;
}

/* LOGO STYLING */
.logo {
  width: 85px;
  height: 85px;
  border-radius: 50%;
  margin: 0 auto 1.2rem auto;
  background: linear-gradient(135deg, #2563eb, #1e3a8a);
  display: flex;
  justify-content: center;
  align-items: center;
    color: #d4af37;
  font-weight: 700;
  font-size: 2rem;
  letter-spacing: 1px;
  box-shadow: 0 8px 22px rgba(0,0,0,0.35);
   border: 2px solid #d4af37;
  user-select: none;
}

/* Title */
.title {
  color: white;
  font-size: 2.2rem;
  font-weight: 600;
}

/* Subtitle */
.subtitle {
  color: #cfd5df;
  font-size: 1.05rem;
  margin-top: 0.3rem;
  margin-bottom: 1.8rem;
}

/* Divider */
.divider {
  width: 60%;
  margin: 0.8rem auto 1.6rem;
  height: 1px;
  background: rgba(255, 255, 255, 0.18);
}

/* Description text */
.description {
  color: #d7dce5;
  line-height: 1.6rem;
  margin-bottom: 2.4rem;
  font-size: 0.95rem;
}

/* Buttons */
.buttons {
  display: flex;
  justify-content: center;
  gap: 1rem;
}

.btn {
  padding: 0.85rem 2.2rem;
  border-radius: 8px;
  background: linear-gradient(135deg, #2563eb, #1d4ed8);
  color: white;
  font-size: 1rem;
  text-decoration: none;
  transition: 0.3s;
}

.btn:hover {
  background: linear-gradient(135deg, #1e40af, #1e3a8a);
  transform: scale(1.05);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
}

.btn-outline {
  padding: 0.85rem 2.2rem;
  border-radius: 8px;
  border: 1px solid rgba(255,255,255,0.25);
  background: rgba(255,255,255,0.05);
  color: #dbe4f3;
  font-size: 1rem;
  text-decoration: none;
  transition: 0.3s;
}

.btn-outline:hover {
  background: rgba(255,255,255,0.15);
  border-color: #93c5fd;
  transform: scale(1.05);
  box-shadow: 0 6px 18px rgba(0,0,0,0.28);
}

/* Fade in animation */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(15px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
