import { useAuth } from "@/lib/useAuth";
import { db } from "@/lib/firebase";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

export type OniokoUserDoc = Record<string, unknown> & {
  superAdmin?: boolean | null;
  createdAt?: string;
  role?: string | null;
  deactivated?: boolean;
  lastSeenChangelogVersion?: string;
  hasCompletedDashboardTour?: boolean;
  hasCompletedExtendedTruthMatrixTour?: boolean;
  hasCompletedConversationAnalysisTour?: boolean;
  hasCompletedTherapyDetailsTour?: boolean;
};

export function useOniokoUser(options?: { enabled?: boolean }) {
  const { user } = useAuth();
  const uid = user?.uid;
  const enabled = options?.enabled ?? true;
  const queryClient = useQueryClient();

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

  const mutation = useMutation({
    mutationFn: async (data: Partial<OniokoUserDoc>) => {
      if (!uid) throw new Error("No user ID");
      const userRef = doc(db, "onioko", uid);
      await updateDoc(userRef, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["onioko-user", uid] });
    },
  });

  return {
    ...query,
    oniokoUser: query.data,
    isSuperAdmin: Boolean(query.data?.superAdmin),
    updateUser: mutation.mutateAsync,
    isUpdating: mutation.isPending,
  };
}
