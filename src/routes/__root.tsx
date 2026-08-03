import { createRootRouteWithContext, Outlet } from '@tanstack/react-router';
import { QueryClient } from '@tanstack/react-query';
import type { JSX } from 'react/jsx-runtime';

interface RootRouteContext {
  queryClient: QueryClient;
  errorComponent: ({ error }: { error: Error }) => JSX.Element;
  notFoundComponent: () => JSX.Element;
}

export const Route = createRootRouteWithContext<RootRouteContext>()({
  component: () => {
    return <Outlet />;
  },
});
