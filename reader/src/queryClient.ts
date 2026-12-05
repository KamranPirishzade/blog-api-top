import axios from "axios";
import { MutationCache, QueryCache, QueryClient } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/queryKeys.ts";
import { shouldRetry } from "@/utils/shouldRetry.ts";

function handleUnauthorized(error: unknown) {
  if (axios.isAxiosError(error) && error.response?.status === 401) {
    queryClient.setQueryData(QUERY_KEYS.ME, null);
  }
}

export const queryClient = new QueryClient({
  queryCache: new QueryCache({ onError: handleUnauthorized }),
  mutationCache: new MutationCache({ onError: handleUnauthorized }),
  defaultOptions: {
    queries: { retry: shouldRetry },
  },
});
