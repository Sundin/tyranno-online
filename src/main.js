import '@fontsource/unifrakturmaguntia/latin-400.css';
import '@fontsource/im-fell-english/latin-400.css';
import '@fontsource/im-fell-english/latin-400-italic.css';
import '@fontsource/im-fell-english-sc/latin-400.css';
import '@fontsource/noto-sans-runic/runic-400.css';
import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import { installAnalytics } from './services/analytics';

const app = createApp(App);
app.use(router);
installAnalytics(router);
app.mount('#app');
