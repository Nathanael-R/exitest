import { create } from "zustand";
import type { User } from "firebase/auth";
import { getAuth, signOut as firebaseSignOut } from "firebase/auth";
import { app } from "@/lib/firebase";

type AuthState = {
  user: User | null;
  initializing: boolean;
  setUser: (u: User | null) => void;
  setInitializing: (v: boolean) => void;
  signOut: () => Promise<void>;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  initializing: true,
  setUser: (u) => set({ user: u }),
  setInitializing: (v) => set({ initializing: v }),
  signOut: async () => {
    await firebaseSignOut(getAuth(app));
    set({ user: null });
  },
}));
