import { useMutation, useQueryClient } from "@tanstack/react-query";
import { login } from "@/api/auth.ts";
import { QUERY_KEYS } from "@/constants/queryKeys.ts";

export function useLogin() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: login,
    onSuccess: (user) => {
      queryClient.setQueryData(QUERY_KEYS.ME, user);
    },
  });
}
