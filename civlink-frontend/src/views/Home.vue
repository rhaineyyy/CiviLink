<template>
  <div class="home">
    <h1>Welcome to CiviLink</h1>
    <p>Your appointment and record management system.</p>
    <router-link to="/login">Login</router-link> |
    <router-link to="/register">Register</router-link>
  </div>
</template>

<script setup>
</script>

<style scoped>
.home { text-align:center; margin-top:4rem; }
a { color:#0f4c81; text-decoration:none; margin:0 0.5rem; }
</style>
