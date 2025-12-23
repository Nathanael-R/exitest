import React, { useEffect } from "react";
import type { User } from "firebase/auth";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { app } from "@/lib/firebase";
import { useAuthStore } from "./authStore";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const setUser = useAuthStore((s) => s.setUser);
  const setInitializing = useAuthStore((s) => s.setInitializing);
  const setRole = useAuthStore((s) => s.setRole);

  useEffect(() => {
    const auth = getAuth(app);
    const unsub = onAuthStateChanged(auth, async (u: User | null) => {
      setUser(u);
      if (u) {
        try {
          const token = await u.getIdTokenResult?.();
          const claims = token?.claims as Record<string, unknown> | undefined;
          const role = typeof claims?.role === "string" ? (claims.role as string) : undefined;
          if (role === "admin" || role === "student") setRole(role);
          else setRole(null);
        } catch {
          setRole(null);
        }
      } else {
        setRole(null);
      }
      setInitializing(false);
    });
    return () => unsub();
  }, [setUser, setInitializing, setRole]);

  return <>{children}</>;
}
