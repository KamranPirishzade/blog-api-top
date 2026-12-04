import { useMutation, useQueryClient } from "@tanstack/react-query";
import { logout } from "@/api/auth.ts";
import { QUERY_KEYS } from "@/constants/queryKeys.ts";

export function useLogout() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: logout,
    onSettled: () => {
      queryClient.setQueryData(QUERY_KEYS.ME, null);
    },
  });
}
