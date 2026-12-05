import { useState } from "react";
import { Markdown } from "@/components/Markdown.tsx";
import { Button, Textarea } from "@/components/ui";

type MarkdownEditorProps = {
  name: string;
  label: string;
  defaultValue?: string;
  error?: string;
};

export function MarkdownEditor({ name, label, defaultValue = "", error }: MarkdownEditorProps) {
  const [value, setValue] = useState(defaultValue);
  const [isPreview, setIsPreview] = useState(false);

  return (
    <div className="flex flex-col gap-2">
      <input type="hidden" name={name} value={value} />

      <div className="flex gap-1">
        <Button
          size="sm"
          variant={isPreview ? "ghost" : "secondary"}
          aria-pressed={!isPreview}
          onClick={() => setIsPreview(false)}
        >
          Write
        </Button>
        <Button
          size="sm"
          variant={isPreview ? "secondary" : "ghost"}
          aria-pressed={isPreview}
          onClick={() => setIsPreview(true)}
        >
          Preview
        </Button>
      </div>

      {isPreview ? (
        <>
          <div className="min-h-80 rounded-sm border border-parchment-400 bg-white/70 p-4">
            {value.trim() ? (
              <Markdown>{value}</Markdown>
            ) : (
              <p className="text-ink-400">Nothing to preview yet.</p>
            )}
          </div>
          {error && <p className="text-sm text-crimson-500">{error}</p>}
        </>
      ) : (
        <Textarea
          label={label}
          rows={16}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          hint="Markdown: # heading, **bold**, *italic*, [link](https://...), - list, `code`"
          error={error}
          className="font-mono"
          required
        />
      )}
    </div>
  );
}
