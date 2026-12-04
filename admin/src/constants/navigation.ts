import { ROUTES } from "@/constants/routes.ts";

export const NAV_LINKS = [
  { to: ROUTES.HOME, label: "Articles" },
  { to: ROUTES.ARTICLE_NEW, label: "New article" },
] as const;

export const DEV_NAV_LINKS = [
  { to: ROUTES.UI_SHOWCASE, label: "UI kit" },
] as const;
