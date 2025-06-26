import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import store from "./store";
import NProgress from 'nprogress';
import Swal from 'sweetalert2';
import { setupInterceptors } from './store/api';
import 'nprogress/nprogress.css'; 
import "@fontsource/poppins"; // defaults to weight 400
// Import Font Awesome component
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import 'bootstrap' // this brings in bootstrap.bundle with dropdown support
import 'bootstrap/dist/js/bootstrap.bundle.min.js'


setupInterceptors(store, router);

const app = createApp(App);

// Import Font Awesome core
import { library } from '@fortawesome/fontawesome-svg-core';

// Import specific icons
import { faUser, faSignOutAlt, faTachometerAlt, faHome, faGears, faBook, faUsers, faUpload, faChevronRight, 
  faBars, faChalkboardTeacher, faGraduationCap, faLevelUpAlt, faQuestionCircle, faClipboard, faProjectDiagram, 
  faCogs, faToggleOn, faPlus, faCog, faCheckCircle, faCloudUploadAlt, faCloudDownloadAlt, faSync, faDatabase, faEyeSlash, 
  faEye, faMarker, faRedoAlt, faRefresh, faChartBar, faPenAlt, faTrashAlt, faCancel, faCross, faTimes, faUserSecret, 
  faChevronDown, faExclamationCircle, faEnvelope, faLock, faKey, faUserGraduate, faCreditCard, faFileDownload } from '@fortawesome/free-solid-svg-icons';

// Add icons to the library
library.add(faUser, faSignOutAlt, faTachometerAlt, faBook, faGears, faHome, faUpload, faUsers, faChevronRight, faBars, faChalkboardTeacher, 
  faGraduationCap, faLevelUpAlt, faQuestionCircle, faClipboard, faProjectDiagram, faCogs, faToggleOn, faPlus, faCog, 
  faCheckCircle, faCloudUploadAlt, faSync, faDatabase, faEyeSlash, faEye, faCloudDownloadAlt, faMarker, faRedoAlt, faRefresh, 
  faChartBar, faPenAlt, faTrashAlt, faCancel, faCross, faTimes, faUserSecret, faChevronDown, faExclamationCircle, faEnvelope, faLock, faKey, faUserGraduate, faCreditCard, faFileDownload );
app.component('font-awesome-icon', FontAwesomeIcon); // Register globally

// Register Swal globally
app.config.globalProperties.$swal = Swal;

app.use(router);
app.use(store);

router.beforeEach((to, from, next) => {
  NProgress.start(); // Start progress bar
  next(); // Always call next() to proceed with navigation
});


router.afterEach(() => {
  NProgress.done(); // Stop progress bar
});


app.mount('#app');
