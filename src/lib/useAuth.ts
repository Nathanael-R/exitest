import { useCallback } from "react";
import { useAuthStore } from "./authStore";

export function useAuth() {
  const user = useAuthStore((s) => s.user);
  const initializing = useAuthStore((s) => s.initializing);
  const signOut = useAuthStore((s) => s.signOut);
  return { user, initializing, signOut };
}

export function useRequireAuth(redirect?: (to: string) => void) {
  const { user, initializing } = useAuth();
  const check = useCallback(() => {
    if (!initializing && !user && redirect) redirect("/login");
  }, [user, initializing, redirect]);
  check();
  return { user, initializing };
}
