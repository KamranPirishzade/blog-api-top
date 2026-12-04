import { createBrowserRouter } from "react-router";
import { ROUTES } from "@/constants/routes.ts";
import { RootLayout } from "@/layouts/RootLayout.tsx";
import { ArticlePage } from "@/pages/ArticlePage.tsx";
import { HomePage } from "@/pages/HomePage.tsx";
import { LoginPage } from "@/pages/LoginPage.tsx";
import { NotFoundPage } from "@/pages/NotFoundPage.tsx";
import { RouteErrorPage } from "@/pages/RouteErrorPage.tsx";
import { SignupPage } from "@/pages/SignupPage.tsx";

export const router = createBrowserRouter([
  {
    path: ROUTES.HOME,
    Component: RootLayout,
    ErrorBoundary: RouteErrorPage,
    children: [
      { index: true, Component: HomePage },
      { path: ROUTES.ARTICLE, Component: ArticlePage },
      { path: ROUTES.LOGIN, Component: LoginPage },
      { path: ROUTES.SIGNUP, Component: SignupPage },
      { path: ROUTES.NOT_FOUND, Component: NotFoundPage },
    ],
  },
]);
