import { Link } from "react-router";
import { ROUTES } from "@/constants/routes.ts";

export function SignupPage() {
  return (
    <section className="mx-auto flex max-w-sm flex-col gap-4">
      <h1 className="text-3xl font-bold">Sign up</h1>
      <p className="text-ink-500">The signup form will live here.</p>
      <p className="text-sm text-ink-500">
        Already have an account?{" "}
        <Link
          to={ROUTES.LOGIN}
          className="font-semibold text-gold-700 underline-offset-4 hover:underline"
        >
          Log in
        </Link>
      </p>
    </section>
  );
}
