// utility/config.js
const isDev = import.meta.env.MODE === 'development';
export const baseURL = isDev
  ? "https://api.seminary.portal.aladeadeseun.net.ng/api"
  : window.location.origin;
