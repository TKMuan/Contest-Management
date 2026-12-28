import api from "#/lib/apiClient"

import type { User, loginCredentials } from '#/auth/auth.types'

interface FrappeResponse<T> {
  data: T;
  message: T
}
interface CSRF_Response {
  csrf_token: string
}

export const authApi = {
  async login(credentials: loginCredentials) {
    const response = await api.post(
      "/api/method/login",
      {
        usr: credentials.user,
        pwd: credentials.password
      }
    );
    return response.data;
  },

  async logout() {
    const response = await api.post(
      "/api/method/logout"
    );

    return response.data;
  },

  async getCurrentUser(): Promise<string> {
    const response = await api.get<FrappeResponse<string>>(
      "/api/method/frappe.auth.get_logged_user"
    );

    return response.data.message;
  },

  async getCsrfToken(): Promise<string> {
    const response = await api.get<FrappeResponse<CSRF_Response>>(
      "/api/method/contest_management.api.auth.get_csrf_token"
    );
    return response.data.message.csrf_token;
  },

  async getUserDetails(userId: string): Promise<User> {
    const response = await api.get<FrappeResponse<User[]>>(
      `/api/resource/User`,
      {
        params: {
          fields: JSON.stringify([
            "name",
            "email",
            "full_name"
          ]),
          filters: JSON.stringify([['name', '=', userId]])
        } 
      }
    );
    const result = response.data.data[0]
    return result
  },
};