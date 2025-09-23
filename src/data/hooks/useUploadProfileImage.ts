import { useMutation, useQueryClient } from "@tanstack/react-query";
import { getDownloadURL, ref, uploadBytesResumable, UploadTask } from "firebase/storage";
import { storage, db, auth } from "@/lib/firebase";
import { doc, setDoc } from "firebase/firestore";
import { updateProfile } from "firebase/auth";
import { useAuthStore } from "@/lib/authStore";

export type UploadArgs = { file: File; onProgress?: (pct: number) => void; timeoutMs?: number };

export function useUploadProfileImage() {
  const role = useAuthStore((s) => s.role);
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async ({ file, onProgress, timeoutMs }: UploadArgs) => {
      const u = auth.currentUser;
      if (!u) throw new Error("No user");
      const key = `profile/${u.uid}/${Date.now()}_${file.name}`;
      const fileRef = ref(storage, key);
      const task: UploadTask = uploadBytesResumable(fileRef, file);
      await new Promise<void>((resolve, reject) => {
        let timeout: ReturnType<typeof setTimeout> | undefined;
        if (timeoutMs && timeoutMs > 0) {
          timeout = setTimeout(() => {
            try { task.cancel(); } catch (err) { console.warn("Upload cancel failed", err); }
            reject(new Error("Upload timed out"));
          }, timeoutMs);
        }
        task.on(
          "state_changed",
          (s) => onProgress?.(Math.round((s.bytesTransferred / s.totalBytes) * 100)),
          (e) => { if (timeout) clearTimeout(timeout); reject(e); },
          () => { if (timeout) clearTimeout(timeout); resolve(); }
        );
      });
      const url = await getDownloadURL(task.snapshot.ref);
      await setDoc(
        doc(db, role === "admin" ? "admins" : "students", u.uid),
        { photoURL: url, updatedAt: new Date() },
        { merge: true }
      );
      await updateProfile(u, { photoURL: url });
      await qc.invalidateQueries({ queryKey: ["userProfile", u.uid] });
      return url as string;
    },
  });
}