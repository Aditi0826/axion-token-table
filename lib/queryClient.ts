// src/lib/queryClient.ts
import { QueryClient } from "@tanstack/react-query"

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchInterval: 0,      // real-time handled via WebSocket
      staleTime: 60 * 1000,    // 1 minute
      retry: 1,                // retry once on failure
    },
  },
})
