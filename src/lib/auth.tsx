import React, { useEffect } from "react";
import type { User } from "firebase/auth";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { app } from "@/lib/firebase";
import { useAuthStore } from "./authStore";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const setUser = useAuthStore((s) => s.setUser);
  const setInitializing = useAuthStore((s) => s.setInitializing);

  useEffect(() => {
    const auth = getAuth(app);
    const unsub = onAuthStateChanged(auth, (u: User | null) => {
      setUser(u);
      setInitializing(false);
    });
    return () => unsub();
  }, [setUser, setInitializing]);

  return <>{children}</>;
}
