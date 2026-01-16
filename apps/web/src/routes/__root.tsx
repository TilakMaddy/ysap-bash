import { createRootRouteWithContext, Outlet } from "@tanstack/react-router";
import { QueryClient } from "@tanstack/react-query";
import { Sidebar } from "@/components/Sidebar";
import { BackgroundEffects } from "@/components/BackgroundEffects";

interface RouterContext {
  queryClient: QueryClient;
}

export const Route = createRootRouteWithContext<RouterContext>()({
  component: RootLayout,
});

function RootLayout() {
  return (
    <div className="min-h-screen bg-cyber-black grid-bg relative">
      <BackgroundEffects />
      <div className="noise-overlay" />

      <div className="flex">
        <Sidebar />
        <main className="flex-1 ml-20 p-6 relative z-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
