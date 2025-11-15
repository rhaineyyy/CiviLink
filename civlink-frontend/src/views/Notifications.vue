<template>
  <div>
    <Header />
    <h2>Notifications</h2>
    <div v-for="n in notifications" :key="n.id">
      <p>{{ n.title }} - {{ n.message }} ({{ n.read_flag ? 'Read':'Unread' }})</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import api from '../services/api';
import Header from '../components/Header.vue';

const notifications = ref([]);
async function load() {
  const { data } = await api.get('/notifications');
  notifications.value = data;
}
onMounted(load);
</script>
