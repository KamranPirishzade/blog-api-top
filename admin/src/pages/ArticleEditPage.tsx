import { useParams } from "react-router";

export function ArticleEditPage() {
  const { id } = useParams();

  return (
    <section className="flex flex-col gap-4">
      <h1 className="text-3xl font-bold">Edit article #{id}</h1>
      <p className="text-ink-500">The edit form will load this article from the API.</p>
    </section>
  );
}
