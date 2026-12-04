import { ROUTES } from "@/constants/routes.ts";

export const NAV_LINKS = [
  { to: ROUTES.HOME, label: "Articles" },
  { to: ROUTES.LOGIN, label: "Log in" },
  { to: ROUTES.SIGNUP, label: "Sign up" },
] as const;
