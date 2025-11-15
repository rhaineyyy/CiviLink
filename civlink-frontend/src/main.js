import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import router from './router';
import { setAuthToken } from './services/api';

const app = createApp(App);
app.use(createPinia());
app.use(router);

const token = localStorage.getItem('token');
if (token) setAuthToken(token);

app.mount('#app');
