import { Link, useParams } from "react-router";
import { ROUTES } from "@/constants/routes.ts";

export function ArticlePage() {
  const { id } = useParams();

  return (
    <article className="flex flex-col gap-4">
      <Link
        to={ROUTES.HOME}
        className="text-sm font-semibold text-gold-700 underline-offset-4 hover:underline"
      >
        All articles
      </Link>
      <h1 className="text-3xl font-bold">Article #{id}</h1>
      <p className="text-ink-500">The article and its comments will load here.</p>
    </article>
  );
}
