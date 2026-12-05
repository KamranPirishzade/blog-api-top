import { createBrowserRouter, type RouteObject } from "react-router";
import { ROUTES } from "@/constants/routes.ts";
import { RequireAdmin } from "@/layouts/RequireAdmin.tsx";
import { RootLayout } from "@/layouts/RootLayout.tsx";
import { ArticleEditPage } from "@/pages/ArticleEditPage.tsx";
import { ArticleNewPage } from "@/pages/ArticleNewPage.tsx";
import { DashboardPage } from "@/pages/DashboardPage.tsx";
import { LoginPage } from "@/pages/LoginPage.tsx";
import { NotFoundPage } from "@/pages/NotFoundPage.tsx";
import { RouteErrorPage } from "@/pages/RouteErrorPage.tsx";
import { UiShowcase } from "@/pages/UiShowcase.tsx";

const devRoutes: RouteObject[] = import.meta.env.DEV
  ? [{ path: ROUTES.UI_SHOWCASE, Component: UiShowcase }]
  : [];

export const router = createBrowserRouter([
  {
    Component: RequireAdmin,
    ErrorBoundary: RouteErrorPage,
    children: [
      {
        path: ROUTES.HOME,
        Component: RootLayout,
        children: [
          { index: true, Component: DashboardPage },
          { path: ROUTES.ARTICLE_NEW, Component: ArticleNewPage },
          { path: ROUTES.ARTICLE_EDIT, Component: ArticleEditPage },
          { path: ROUTES.NOT_FOUND, Component: NotFoundPage },
        ],
      },
    ],
  },
  { path: ROUTES.LOGIN, Component: LoginPage, ErrorBoundary: RouteErrorPage },
  ...devRoutes,
]);
