<template>
  <div class="register-wrapper">
    <!-- Background Accents -->
    <div class="accent accent-top"></div>
    <div class="accent accent-bottom"></div>

    <!-- Register Card -->
    <div class="register-card">

      <!-- Logo -->
      <div class="logo">
        <span>CL</span>
      </div>

      <h2 class="title">Create Your Account</h2>
      <p class="subtitle">Fill out the form to register in the CiviLink system</p>

      <form @submit.prevent="submit" class="form">

        <label>Full Name</label>
        <input v-model="name" placeholder="Enter full name" class="input" />

        <label>Email Address</label>
        <input v-model="email" placeholder="Enter email address" class="input" />

        <label>Password</label>
        <input v-model="password" type="password" placeholder="Create password" class="input" />

        <button class="btn">Register</button>
      </form>

      <p v-if="err" class="error">{{ err }}</p>

      <div class="login-link">
        Already have an account?
        <router-link to="/login">Login here</router-link>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import api from '../services/api';
import { useRouter } from 'vue-router';

const name = ref('');
const email = ref('');
const password = ref('');
const err = ref('');
const router = useRouter();

async function submit() {
  try {
    await api.post('/auth/register', {
      name: name.value,
      email: email.value,
      password: password.value
    });
    router.push('/login');
  } catch (e) {
    err.value = e.response?.data?.message || 'Registration failed';
  }
}
</script>

<style scoped>
/* MAIN BACKGROUND */
.register-wrapper {
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(to bottom right, #0f172a, #1e293b, #334155);
  position: relative;
  overflow: hidden;
  padding: 1rem;
}

/* Background blur accents */
.accent {
  position: absolute;
  width: 460px;
  height: 460px;
  border-radius: 50%;
  filter: blur(110px);
  opacity: 0.17;
}

.accent-top {
  top: -150px;
  left: -130px;
  background: #3b82f6;
}

.accent-bottom {
  bottom: -160px;
  right: -130px;
  background: #64748b;
}

/* REGISTER CARD */
.register-card {
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(14px);
  border: 1px solid rgba(255, 255, 255, 0.15);
  padding: 3rem 2.4rem;
  width: 430px;
  border-radius: 18px;
  box-shadow: 0 20px 45px rgba(0, 0, 0, 0.35);
  animation: fadeIn 0.8s ease-out;
  text-align: center;
}

/* LOGO */
.logo {
  width: 85px;
  height: 85px;
  border-radius: 50%;
  margin: 0 auto 1.3rem auto;
  background: linear-gradient(135deg, #2563eb, #1e3a8a);
  display: flex;
  justify-content: center;
  align-items: center;
  color: #d4af37;
  font-weight: 700;
  font-size: 2rem;
  letter-spacing: 1px;
  border: 2px solid #d4af37;
  box-shadow: 0 8px 22px rgba(0,0,0,0.35);
  user-select: none;
}

/* TITLE + SUBTITLE */
.title {
  color: white;
  font-size: 1.9rem;
  font-weight: 600;
  margin-bottom: 0.3rem;
}

.subtitle {
  color: #cfd5df;
  font-size: 0.96rem;
  margin-bottom: 2rem;
}

/* LABELS */
label {
  color: #d8dde6;
  font-size: 0.88rem;
  display: block;
  text-align: left;
  margin-bottom: 0.4rem;
  margin-top: 1rem;
}

/* INPUT FIELDS */
.input {
  width: 100%;
  padding: 0.78rem;
  border-radius: 9px;
  border: 1px solid rgba(255,255,255,0.25);
  background: rgba(255,255,255,0.12);
  color: white;
  font-size: 1rem;
  outline: none;
  transition: 0.25s;
}

.input::placeholder {
  color: #e5e7eb;
}

.input:focus {
  background: rgba(255,255,255,0.22);
  border-color: #93c5fd;
  transform: scale(1.015);
}

/* REGISTER BUTTON */
.btn {
  margin-top: 1.9rem;
  width: 100%;
  padding: 0.9rem;
  border-radius: 9px;
  border: none;
  background: linear-gradient(135deg, #2563eb, #1d4ed8);
  color: white;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: 0.3s;
}

.btn:hover {
  background: linear-gradient(135deg, #1e40af, #1e3a8a);
  transform: scale(1.05);
  box-shadow: 0 6px 20px rgba(0,0,0,0.28);
}

/* ERROR MESSAGE */
.error {
  color: #ffb3b3;
  margin-top: 1rem;
  font-size: 0.95rem;
  font-weight: 500;
}

/* LOGIN LINK */
.login-link {
  margin-top: 1.3rem;
  color: #cfd5df;
  font-size: 0.92rem;
}

.login-link a {
  color: #93c5fd;
  margin-left: 4px;
  text-decoration: none;
  font-weight: 500;
}

.login-link a:hover {
  text-decoration: underline;
}

/* ANIMATION */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(15px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
