import { useActionState } from "react";
import { z } from "zod";
import { MarkdownEditor } from "@/components/MarkdownEditor.tsx";
import { Alert, Button, Checkbox, Input } from "@/components/ui";
import { articleSchema, type ArticleInput } from "@/schemas/article.ts";
import type { FormState } from "@/types/form.ts";
import { getErrorMessage } from "@/utils/getErrorMessage.ts";

type ArticleState = FormState<"title" | "content" | "published">;

type ArticleFormProps = {
  initialValues?: ArticleInput;
  submitLabel: string;
  onSubmit: (input: ArticleInput) => Promise<void>;
};

export function ArticleForm({ initialValues, submitLabel, onSubmit }: ArticleFormProps) {
  async function articleAction(_prevState: ArticleState, formData: FormData): Promise<ArticleState> {
    const input = {
      title: String(formData.get("title") ?? ""),
      content: String(formData.get("content") ?? ""),
      published: formData.get("published") === "on",
    };
    const values = { title: input.title, published: input.published ? "on" : "" };
    const result = articleSchema.safeParse(input);

    if (!result.success) {
      return { values, fieldErrors: z.flattenError(result.error).fieldErrors };
    }

    try {
      await onSubmit(result.data);
    } catch (error) {
      return { values, error: getErrorMessage(error) };
    }

    return {};
  }

  const [state, formAction, isPending] = useActionState(articleAction, {});

  return (
    <form action={formAction} noValidate className="flex flex-col gap-5">
      {state.error && <Alert variant="error">{state.error}</Alert>}

      <Input
        name="title"
        label="Title"
        defaultValue={state.values?.title ?? initialValues?.title}
        error={state.fieldErrors?.title?.[0]}
        required
      />

      <MarkdownEditor
        name="content"
        label="Content"
        defaultValue={initialValues?.content}
        error={state.fieldErrors?.content?.[0]}
      />

      <Checkbox
        name="published"
        label="Published"
        description="Published articles are visible to everyone on the blog."
        defaultChecked={state.values ? state.values.published === "on" : initialValues?.published}
      />

      <Button type="submit" isLoading={isPending} className="self-start">
        {submitLabel}
      </Button>
    </form>
  );
}
