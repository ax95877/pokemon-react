import { createRootRoute, Outlet } from "@tanstack/react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: 5 * 60 * 1000, //5 minutes
            gcTime: 10 * 60 * 1000, //10 minutes
            retry: 2, //2 retry attempts
        },
    },
});

export const Route = createRootRoute({

    component: () => (
        <QueryClientProvider client={queryClient}>
            <div className="min-h-screen"><Outlet /></div>
        </QueryClientProvider>
    ),
})