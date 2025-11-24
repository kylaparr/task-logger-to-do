// resources/js/bootstrap.js
import '../css/app.css'; // CSS import

import axios from 'axios';

window.axios = axios;
window.axios.defaults.headers.common['X-Requested-With'] = 'XMLHttpRequest';
