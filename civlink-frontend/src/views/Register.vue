<template>
  <div class="register-page">
    <h2>Register</h2>
    <form @submit.prevent="submit">
      <input v-model="name" placeholder="Full Name" />
      <input v-model="email" placeholder="Email" />
      <input v-model="password" type="password" placeholder="Password" />
      <button>Register</button>
    </form>
    <p v-if="err">{{ err }}</p>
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
    await api.post('/auth/register', { name:name.value, email:email.value, password:password.value });
    router.push('/login');
  } catch (e) { err.value = e.response?.data?.message || 'Registration failed'; }
}
</script>

<style scoped>
.register-page { max-width:400px; margin:2rem auto; padding:2rem; border:1px solid #ccc; border-radius:8px; }
input { display:block; width:100%; margin-bottom:1rem; padding:0.5rem; }
button { padding:0.5rem 1rem; background:#0f4c81; color:white; border:none; cursor:pointer; }
</style>
