<template>
  <div class="login-page">
    <h2>Login</h2>
    <form @submit.prevent="submit">
      <input v-model="email" placeholder="Email" />
      <input v-model="password" type="password" placeholder="Password" />
      <button>Login</button>
    </form>
    <p v-if="err">{{ err }}</p>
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
.login-page { max-width:400px; margin:2rem auto; padding:2rem; border:1px solid #ccc; border-radius:8px; }
input { display:block; width:100%; margin-bottom:1rem; padding:0.5rem; }
button { padding:0.5rem 1rem; background:#0f4c81; color:white; border:none; cursor:pointer; }
</style>
