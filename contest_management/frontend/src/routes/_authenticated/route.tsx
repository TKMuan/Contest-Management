import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { authApi } from "#/auth/auth.api";

export const Route = createFileRoute("/_authenticated")({
  beforeLoad: async ({ context, location }) => {
    try {
      const userId = await authApi.getCurrentUser();

      if (!userId || userId === "Guest") {
        throw redirect({
          to: "/auth",
          search: {
            redirect: location.href,
          },
        });
      }
    } catch (error) {
      if (
        error instanceof Error &&
        error.name === "Redirect"
      ) {
        throw error;
      }

      throw redirect({
        to: "/auth",
        search: {
          redirect: location.href,
        },
      });
    }
  },

  component: () => <Outlet />,
});