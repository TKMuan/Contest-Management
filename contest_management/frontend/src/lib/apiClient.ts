import axios from 'axios'

const api = axios.create({
    baseURL: "/",
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
    }
})

// Attach CSRF token to state-changing requests.
api.interceptors.request.use((config) => {
  const csrfToken = sessionStorage.getItem("csrf_token");

  if (csrfToken && ["put",'post', 'patch', 'delete'].includes(
    config.method?.toLowerCase() ?? ""
  )) {
    config.headers.set("X-Frappe-CSRF-Token", csrfToken);
  }

  return config;
});

export default api;