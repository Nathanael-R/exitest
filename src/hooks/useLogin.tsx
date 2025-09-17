import { LoginResult, loginWithEmail } from "@/data/fetchers/auth";
import { useMutation } from "@tanstack/react-query";
import { Auth } from "firebase/auth";
import { useCallback } from "react";

export function useLogin(auth: Auth) {
  type Variables = { email: string; password: string };
  const mutation = useMutation<LoginResult, Error, Variables>({
    mutationFn: ({ email, password }: Variables) =>
      loginWithEmail(auth, email, password),
  });

  const login = useCallback(
    async (email: string, password: string) => {
      const res = await mutation.mutateAsync({ email, password });
      return res;
    },
    [mutation]
  );

  return {
    login,
    isLoading: mutation.status === "pending",
    error: mutation.error,
    data: mutation.data,
  };
}