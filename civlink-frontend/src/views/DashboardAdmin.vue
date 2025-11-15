<template>
  <div>
    <Header />
    <h2>Admin Dashboard</h2>
    <router-link to="/appointments">Manage Appointments</router-link>
    <router-link to="/records">Manage Records</router-link>
    <router-link to="/notifications">Notifications</router-link>
  </div>
</template>

<script setup>
import Header from '../components/Header.vue';
</script>
