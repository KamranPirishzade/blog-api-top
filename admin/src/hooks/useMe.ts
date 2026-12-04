import { useQuery } from "@tanstack/react-query";
import { getMe } from "@/api/auth.ts";
import { QUERY_KEYS } from "@/constants/queryKeys.ts";

export function useMe() {
  return useQuery({
    queryKey: QUERY_KEYS.ME,
    queryFn: getMe,
    staleTime: 5 * 60 * 1000,
  });
}
