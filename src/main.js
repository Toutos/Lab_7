import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import './style.css';

import apiServices from './plugins/api/services';

createApp(App).use(router).use(apiServices).mount('#app');
