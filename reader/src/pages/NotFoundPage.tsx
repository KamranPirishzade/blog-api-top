import { Link } from "react-router";
import { ROUTES } from "@/constants/routes.ts";

export function NotFoundPage() {
  return (
    <section className="flex flex-col items-start gap-4">
      <h1 className="text-3xl font-bold">Page not found</h1>
      <p className="text-navy-500">This page does not exist.</p>
      <Link
        to={ROUTES.HOME}
        className="font-semibold text-mint-700 underline-offset-4 hover:underline"
      >
        Back to articles
      </Link>
    </section>
  );
}
