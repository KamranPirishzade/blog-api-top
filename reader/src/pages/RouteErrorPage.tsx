import { isRouteErrorResponse, Link, useRouteError } from "react-router";
import { Alert } from "@/components/ui/index.ts";
import { ROUTES } from "@/constants/routes.ts";

export function RouteErrorPage() {
  const error = useRouteError();

  const message = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : error instanceof Error
      ? error.message
      : "Unknown error";

  return (
    <section className="mx-auto flex max-w-xl flex-col items-start gap-4 px-6 py-16">
      <Alert variant="error" title="Something went wrong" className="w-full">
        {message}
      </Alert>
      <Link
        to={ROUTES.HOME}
        className="font-semibold text-gold-700 underline-offset-4 hover:underline"
      >
        Back to articles
      </Link>
    </section>
  );
}
