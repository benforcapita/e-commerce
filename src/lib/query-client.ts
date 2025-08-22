import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: (failureCount, error: Error) => {
        // Don't retry on 4xx errors except 408, 409, 429
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const status = (error as any)?.status;
        if (status >= 400 && status < 500) {
          if ([408, 409, 429].includes(status)) {
            return failureCount < 3;
          }
          return false;
        }
        return failureCount < 3;
      },
    },
    mutations: {
      retry: (failureCount, error: Error) => {
        // Don't retry on 4xx errors
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const status = (error as any)?.status;
        if (status >= 400 && status < 500) {
          return false;
        }
        return failureCount < 2;
      },
    },
  },
});
