import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { auth, db } from "@/lib/firebase";
import { doc, getDoc } from "firebase/firestore";

export type UserRole = "admin" | "student" | null;

const ROLE_TTL_MS = 60_000; // cache for 1 minute
const roleCache = new Map<string, { role: UserRole; ts: number }>();

async function resolveRoleFromFirestore(uid: string): Promise<UserRole> {
  try {
    const adminSnap = await getDoc(doc(db, "admins", uid));
    if (adminSnap.exists()) return "admin";
    const studentSnap = await getDoc(doc(db, "students", uid));
    if (studentSnap.exists()) {
      const data = studentSnap.data() as { role?: "admin" | "student" } | undefined;
      return data?.role === "admin" ? "admin" : "student";
    }
    return "student";
  } catch {
    return null;
  }
}

export async function getUserRoleCached(): Promise<UserRole> {
  const current = auth.currentUser;
  if (!current?.uid) return null;
  const cached = roleCache.get(current.uid);
  const now = Date.now();
  if (cached && now - cached.ts < ROLE_TTL_MS) return cached.role;
  const role = await resolveRoleFromFirestore(current.uid);
  roleCache.set(current.uid, { role, ts: now });
  return role;
}

export function clearUserRoleCache(uid?: string) {
  if (uid) roleCache.delete(uid);
  else roleCache.clear();
}

export function useEnforceDashboardRole(expected: "admin" | "student") {
  const navigate = useNavigate();
  useEffect(() => {
    let cancelled = false;
    async function run() {
      const current = auth.currentUser;
      if (!current?.uid) return;
      const role = await getUserRoleCached();
      if (cancelled) return;
      if (role === null) return;
      if (expected === "admin" && role !== "admin") navigate("/student-dashboard", { replace: true });
      if (expected === "student" && role === "admin") navigate("/admin-dashboard", { replace: true });
    }
    run();
    return () => { cancelled = true; };
  }, [expected, navigate]);
}
