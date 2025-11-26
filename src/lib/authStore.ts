import { create } from "zustand";
import type { User } from "firebase/auth";
import { getAuth, signOut as firebaseSignOut } from "firebase/auth";
import { app } from "@/lib/firebase";
import { clearUserRoleCache } from "@/lib/authRole";

type AuthState = {
  user: User | null;
  initializing: boolean;
  setUser: (u: User | null) => void;
  setInitializing: (v: boolean) => void;
  signOut: () => Promise<void>;
  getDisplayName: () => string;
  role: "admin" | "student" | null;
  setRole: (r: "admin" | "student" | null) => void;
  persona?: string | null;
  setPersona: (p: string | null) => void;
  timezone?: string | null;
  setTimezone: (tz: string | null) => void;
  
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  initializing: true,
  role: null,
  persona: null,
  timezone: null,
  setUser: (u) => set({ user: u }),
  setInitializing: (v) => set({ initializing: v }),
  setRole: (r) => set({ role: r }),
  setPersona: (p) => set({ persona: p }),
  setTimezone: (tz) => set({ timezone: tz }),
  signOut: async () => {
    await firebaseSignOut(getAuth(app));
    try { clearUserRoleCache(); } catch (e) { console.warn("role cache clear failed", e); }
    set({ user: null, role: null });
  },
  getDisplayName: () => {
    const auth = getAuth(app);
    const u = auth.currentUser;
    if (!u) return "User";
    const dn = u.displayName?.trim();
    if (dn) return dn;
    const email = u.email || "";
    const local = email.split("@")[0];
    return local || "User";
  },
}));
