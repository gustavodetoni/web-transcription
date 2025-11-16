import { createRootRoute, HeadContent, Outlet } from "@tanstack/react-router";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        title: "STCA",
      },
    ],
  }),
  component: () => (
    <>
      <HeadContent />
      <Outlet />
    </>
  ),
  notFoundComponent() {
    return (
      <div className="relative flex h-screen flex-col items-center justify-center bg-black text-white">
        404
      </div>
    );
  },
});
