<template>
  <div class="login-wrapper">
    <!-- Government Accent Shapes -->
    <div class="accent accent-left"></div>
    <div class="accent accent-right"></div>

    <!-- Login Card -->
    <div class="login-card">
      <!-- Logo / System Name -->
      <div class="header">
        <div class="logo-circle">
          <span class="logo-text">CL</span>
        </div>
        <h1 class="system-name">CiviLink System</h1>
        <p class="system-subtitle">Government Information Access Portal</p>
      </div>

      <form @submit.prevent="submit" class="form">
        <label>Email Address</label>
        <input v-model="email" placeholder="Enter government email" class="input" />

        <label>Password</label>
        <input v-model="password" type="password" placeholder="Enter password" class="input" />

        <button class="btn">Access Portal</button>
      </form>

      <p v-if="err" class="error">{{ err }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useAuthStore } from '../store';
import { useRouter } from 'vue-router';

const auth = useAuthStore();
const email = ref('');
const password = ref('');
const err = ref('');
const router = useRouter();

async function submit() {
  try {
    await auth.login(email.value, password.value);
    router.push(auth.user.role === 'admin' ? '/admin' : '/dashboard');
  } catch (e) {
    err.value = e.response?.data?.message || 'Login failed';
  }
}
</script>

<style scoped>
/* Government Theme Background */
.login-wrapper {
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(to bottom right, #0b1e39, #102b4e, #193660);
  position: relative;
  overflow: hidden;
  padding: 1rem;
}

/* Blue/Gold Government Accents */
.accent {
  position: absolute;
  width: 500px;
  height: 500px;
  border-radius: 50%;
  filter: blur(130px);
  opacity: 0.15;
}

.accent-left {
  top: -140px;
  left: -120px;
  background: #244f9e;
}

.accent-right {
  bottom: -150px;
  right: -130px;
  background: #d4af37;
}

/* Login Card */
.login-card {
  background: rgba(255,255,255,0.08);
  border: 1px solid rgba(255,255,255,0.18);
  backdrop-filter: blur(14px);
  width: 420px;
  padding: 3rem 2.5rem;
  border-radius: 16px;
  box-shadow: 0px 25px 45px rgba(0,0,0,0.4);
  animation: fadeIn 0.7s ease-out;
}

/* Header Section */
.header {
  text-align: center;
  margin-bottom: 2rem;
}

.logo-circle {
  width: 70px;
  height: 70px;
  background: linear-gradient(135deg, #113866, #1b4f8a);
  border: 2px solid #d4af37;
  border-radius: 50%;
  margin: 0 auto 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.logo-text {
  font-size: 1.8rem;
  color: #d4af37;
  font-weight: 700;
}

.system-name {
  color: white;
  font-size: 1.9rem;
  font-weight: 700;
}

.system-subtitle {
  color: #cdd3dd;
  font-size: 0.95rem;
  margin-top: 0.3rem;
}

/* Labels */
label {
  color: #e3e7ee;
  font-size: 0.88rem;
  display: block;
  margin-bottom: 0.4rem;
  margin-top: 0.8rem;
  font-weight: 500;
}

/* Inputs */
.input {
  width: 100%;
  padding: 0.75rem;
  border-radius: 8px;
  border: 1px solid rgba(255,255,255,0.25);
  background: rgba(255,255,255,0.17);
  color: white;
  font-size: 1rem;
  outline: none;
  transition: 0.25s;
}

.input::placeholder {
  color: #d7dce2;
}

.input:focus {
  background: rgba(255,255,255,0.28);
  border-color: #d4af37;
  transform: scale(1.015);
}

/* Button - Blue & Gold (Government Standard) */
.btn {
  width: 100%;
  margin-top: 1.5rem;
  padding: 0.85rem;
  border-radius: 8px;
  border: none;
  background: linear-gradient(135deg, #1b4f8a, #123d70);
  color: #f9f9f9;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: 0.3s;
  border-left: 4px solid #d4af37;
}

.btn:hover {
  background: linear-gradient(135deg, #123d70, #0d2f58);
  transform: scale(1.03);
  box-shadow: 0 8px 20px rgba(0,0,0,0.35);
}

/* Error Message */
.error {
  margin-top: 1.2rem;
  color: #ffb3b3;
  text-align: center;
  font-size: 0.95rem;
  font-weight: 500;
}

/* Fade Animation */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(15px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
