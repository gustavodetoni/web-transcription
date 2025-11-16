import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createRouter, RouterProvider } from "@tanstack/react-router";
// import { Toaster } from "sonner";

import { ThemeProvider } from "./components/ui/theme-provider";
import { routeTree } from "./routeTree.gen";

const queryClient = new QueryClient();

const router = createRouter({
  routeTree,
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} defaultPreload="intent" />
        {/*<Toaster theme="dark" />*/}
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
