import { useAuth } from "@/lib/useAuth";
import { db } from "@/lib/firebase";
import { doc, getDoc } from "firebase/firestore";
import { useQuery } from "@tanstack/react-query";

export type OniokoUserDoc = Record<string, unknown> & {
  superAdmin?: boolean | null;
  createdAt?: string;
  role?: string | null;
  deactivated?: boolean;
};

export function useOniokoUser(options?: { enabled?: boolean }) {
  const { user } = useAuth();
  const uid = user?.uid;
  const enabled = options?.enabled ?? true;

  const query = useQuery<OniokoUserDoc | null>({
    queryKey: ["onioko-user", uid],
    enabled: Boolean(uid) && enabled,
    queryFn: async () => {
      if (!uid) return null;
      const userRef = doc(db, "onioko", uid);
      const snapshot = await getDoc(userRef);
      if (!snapshot.exists()) return null;
      return snapshot.data() as OniokoUserDoc;
    },
  });

  return {
    ...query,
    oniokoUser: query.data,
    isSuperAdmin: Boolean(query.data?.superAdmin),
  };
}
