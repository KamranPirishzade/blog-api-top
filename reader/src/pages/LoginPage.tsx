import { Link } from "react-router";
import { ROUTES } from "@/constants/routes.ts";

export function LoginPage() {
  return (
    <section className="mx-auto flex max-w-sm flex-col gap-4">
      <h1 className="text-3xl font-bold">Log in</h1>
      <p className="text-ink-500">The login form will live here.</p>
      <p className="text-sm text-ink-500">
        No account yet?{" "}
        <Link
          to={ROUTES.SIGNUP}
          className="font-semibold text-gold-700 underline-offset-4 hover:underline"
        >
          Sign up
        </Link>
      </p>
    </section>
  );
}
