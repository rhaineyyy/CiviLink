<template>
  <div>
    <div v-for="r in records" :key="r.id" class="record-card">
      <p>{{ r.record_type }} - {{ r.first_name }} {{ r.last_name }}</p>
      <p>{{ r.details }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import api from '../services/api';

const records = ref([]);
async function load() {
  const { data } = await api.get('/records');
  records.value = data;
}
onMounted(load);
</script>

<style scoped>
.record-card { border:1px solid #ccc; margin:0.5rem; padding:0.5rem; border-radius:6px; }
</style>
