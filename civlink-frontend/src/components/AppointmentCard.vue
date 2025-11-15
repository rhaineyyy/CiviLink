<template>
  <div class="appointment-card">
    <p>Type: {{ a.record_type }}</p>
    <p>Date: {{ a.appointment_date }} Time: {{ a.appointment_time }}</p>
    <p>Status: {{ a.status }}</p>
    <p>Notes: {{ a.notes }}</p>
  </div>
</template>

<script setup>
const props = defineProps({ a: Object });
</script>

<style scoped>
.appointment-card { border:1px solid #ccc; margin:0.5rem; padding:0.5rem; border-radius:6px; }
</style>
