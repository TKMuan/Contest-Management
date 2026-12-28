
import {
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";

import { useQuery, useQueryClient } from "@tanstack/react-query";

import { AuthContext } from "./auth.context";
import { authApi } from "#/auth/auth.api";

import type {
  User,
  loginCredentials,
} from "#/auth/auth.types";

const USER_QUERY_KEY = ["auth", "user"];

interface Props {
  children: ReactNode;
}

export function AuthProvider({ children }: Props) {
  const queryClient = useQueryClient();

  const [initialized, setInitialized] = useState(false);

  const userQuery = useQuery({
    queryKey: USER_QUERY_KEY,
    enabled: initialized,
    queryFn: async (): Promise<User> => {
      const userId = await authApi.getCurrentUser();

      if (!userId || userId === "Guest") {
        throw new Error("Not authenticated");
      }

      return authApi.getUserDetails(userId);
    },

    retry: false,

    // Check the session again periodically.
    refetchInterval: 5 * 60 * 1000,
  });

  // Initialize the existing session.
  useEffect(() => {
    authApi
      .getCsrfToken()
      .catch(() => {
        // Token retrieval may fail for an unauthenticated session.
      })
      .finally(() => {
        setInitialized(true);
      });
  }, []);

  const login = useCallback(
    async (credentials: loginCredentials) => {
      await authApi.login(credentials);

      // Retrieve CSRF token after login.
      const csrfToken = await authApi.getCsrfToken();

      sessionStorage.setItem("csrf_token", csrfToken);

      // Retrieve the newly authenticated user.
      await queryClient.query({
        queryKey: USER_QUERY_KEY,
        queryFn: async () => {
          const userId = await authApi.getCurrentUser();
          return authApi.getUserDetails(userId);
        },
      });
    },
    [queryClient]
  );

  const logout = useCallback(async () => {
    try {
      await authApi.logout();
    } finally {
      sessionStorage.removeItem("csrf_token");

      // Remove all cached authentication data.
      queryClient.removeQueries({
        queryKey: USER_QUERY_KEY,
      });

      // Clear other user-specific cached data too.
      queryClient.clear();
    }
  }, [queryClient]);


  const refreshUser = useCallback(async () => {
    await queryClient.invalidateQueries({
      queryKey: USER_QUERY_KEY,

    });
  }, [queryClient]);

  const user = userQuery.data ?? null;

  const value = {
    user,
    isAuthenticated: !!user,
    isLoading: !initialized || userQuery.isPending,
    login,
    logout,
    refreshUser,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
