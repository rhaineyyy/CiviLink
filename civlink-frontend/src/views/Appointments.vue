<template>
  <div>
    <Header />
    <h2>Appointments</h2>
    <AppointmentForm @created="load" />
    <AppointmentCard v-for="a in appointments" :key="a.id" :a="a" />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import api from '../services/api';
import Header from '../components/Header.vue';
import AppointmentForm from '../components/AppointmentForm.vue';
import AppointmentCard from '../components/AppointmentCard.vue';

const appointments = ref([]);
async function load() {
  const { data } = await api.get('/appointments');
  appointments.value = data;
}
onMounted(load);
</script>
