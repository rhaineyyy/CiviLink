<template>
  <div>
    <Header />
    <h2>User Dashboard</h2>
    <router-link to="/appointments">My Appointments</router-link>
    <router-link to="/records">Records</router-link>
    <router-link to="/notifications">Notifications</router-link>
  </div>
</template>

<script setup>
import Header from '../components/Header.vue';
</script>
