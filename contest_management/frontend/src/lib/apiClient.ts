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

  if (csrfToken && !["get", "head", "options"].includes(
    config.method?.toLowerCase() ?? "get"
  )) {
    config.headers.set("X-Frappe-CSRF-Token", csrfToken);
  }

  return config;
});

export default api;