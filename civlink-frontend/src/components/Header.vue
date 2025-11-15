<template>
  <header class="header">
    <h1>CiviLink</h1>
    <nav>
      <router-link to="/">Home</router-link>
      <router-link v-if="!user" to="/login">Login</router-link>
      <router-link v-if="!user" to="/register">Register</router-link>
      <router-link v-if="user" to="/dashboard">Dashboard</router-link>
      <button v-if="user" @click="logout">Logout</button>
    </nav>
  </header>
</template>

<script setup>
import { useAuthStore } from '../store';
import { storeToRefs } from 'pinia';
import { useRouter } from 'vue-router';

const auth = useAuthStore();
const { user } = storeToRefs(auth);
const router = useRouter();

function logout() {
  auth.logout();
  router.push('/');
}
</script>

<style scoped>
.header { display:flex; justify-content:space-between; padding:1rem; background:#0f4c81; color:white; }
nav a { margin-right:1rem; color:white; text-decoration:none; }
button { background:red; color:white; border:none; padding:0.3rem 0.7rem; cursor:pointer; }
</style>
