<template>
  <form @submit.prevent="submit">
    <select v-model="record_type">
      <option>Birth</option>
      <option>Marriage</option>
      <option>Death</option>
    </select>
    <input type="date" v-model="date" />
    <input type="time" v-model="time" />
    <textarea v-model="notes" placeholder="Notes"></textarea>
    <button>Submit Appointment</button>
  </form>
</template>

<script setup>
import { ref } from 'vue';
import api from '../services/api';
import { defineEmits } from 'vue';
const emit = defineEmits(['created']);

const record_type = ref('Birth');
const date = ref('');
const time = ref('');
const notes = ref('');

async function submit() {
  await api.post('/appointments', { record_type:record_type.value, appointment_date:date.value, appointment_time:time.value, notes:notes.value });
  emit('created');
}
</script>
