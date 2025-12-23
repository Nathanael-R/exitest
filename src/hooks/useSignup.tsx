import { LoginResult, signUpWithEmail } from "@/data/fetchers/auth";
import { useMutation } from "@tanstack/react-query";
import { Auth } from "firebase/auth";
import { useCallback } from "react";

export function useSignup(auth: Auth) {
  type Variables = { email: string; password: string; displayName?: string };
  const mutation = useMutation<LoginResult, Error, Variables>({
    mutationFn: ({ email, password, displayName }: Variables) =>
      signUpWithEmail(auth, email, password, displayName),
  });

  const signup = useCallback(
    async (email: string, password: string, displayName?: string) => {
      const res = await mutation.mutateAsync({ email, password, displayName });
      return res;
    },
    [mutation]
  );

  return {
    signup,
    isLoading: mutation.status === "pending",
    error: mutation.error,
    data: mutation.data,
  };
}
