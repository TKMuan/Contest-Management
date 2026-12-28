export interface User{
    name: string,
    email: string
    full_name: string,
}
export interface loginCredentials {
    user: string,
    password: string
}
export interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: loginCredentials) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}