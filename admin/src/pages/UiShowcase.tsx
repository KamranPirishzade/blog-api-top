import { useState, type FormEvent, type ReactNode } from "react";
import {
  Alert,
  Badge,
  Button,
  Card,
  Checkbox,
  FormField,
  Input,
  Spinner,
  Textarea,
} from "@/components/ui/index.ts";

const sections = [
  "Button",
  "Input",
  "Textarea",
  "Checkbox",
  "FormField",
  "Badge",
  "Alert",
  "Spinner",
  "Card",
  "Composition",
];

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <section id={title} className="scroll-mt-8 border-b border-parchment-200 py-10">
      <h2 className="text-2xl font-semibold text-ink-900">{title}</h2>
      <p className="mt-1 text-sm text-ink-500">{description}</p>
      <div className="mt-6 flex flex-col gap-8">{children}</div>
    </section>
  );
}

function Example({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <code className="w-fit rounded bg-parchment-100 px-2 py-1 text-xs text-ink-700">
        {label}
      </code>
      <div className="flex flex-wrap items-center gap-4 rounded-lg border border-dashed border-parchment-300 bg-parchment-100/40 p-6">
        {children}
      </div>
    </div>
  );
}

function ButtonSection() {
  const [isSaving, setIsSaving] = useState(false);
  const [clicks, setClicks] = useState(0);

  function handleSave() {
    setIsSaving(true);
    setTimeout(() => setIsSaving(false), 1500);
  }

  return (
    <Section
      title="Button"
      description='Variants, sizes and states. Defaults to type="button" so it never submits a form by accident.'
    >
      <Example label='variant="primary | secondary | danger | ghost"'>
        <Button>Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="danger">Danger</Button>
        <Button variant="ghost">Ghost</Button>
      </Example>
      <Example label='size="sm | md | lg"'>
        <Button size="sm">Small</Button>
        <Button size="md">Medium</Button>
        <Button size="lg">Large</Button>
      </Example>
      <Example label="disabled / isLoading">
        <Button disabled>Disabled</Button>
        <Button variant="secondary" disabled>
          Disabled
        </Button>
        <Button isLoading>Saving</Button>
        <Button variant="danger" isLoading>
          Deleting
        </Button>
      </Example>
      <Example label="interactive: isLoading={isSaving} onClick={...}">
        <Button isLoading={isSaving} onClick={handleSave}>
          {isSaving ? "Saving..." : "Save post"}
        </Button>
        <Button variant="secondary" onClick={() => setClicks((c) => c + 1)}>
          Clicked {clicks} times
        </Button>
      </Example>
      <Example label="fullWidth / className override">
        <div className="flex w-full flex-col gap-3">
          <Button fullWidth>Full width</Button>
          <Button className="bg-woad-600 text-parchment-50 hover:bg-woad-700">
            className=&quot;bg-woad-600&quot; wins over the default
          </Button>
        </div>
      </Example>
    </Section>
  );
}

function InputSection() {
  const [email, setEmail] = useState("");
  const emailError =
    email && !email.includes("@") ? "Please enter a valid email" : undefined;

  return (
    <Section
      title="Input"
      description="Label, hint and error are linked to the input for screen readers (useId, aria-describedby, aria-invalid)."
    >
      <Example label="label / placeholder">
        <Input label="Title" placeholder="My first post" containerClassName="w-72" />
      </Example>
      <Example label="hint / required">
        <Input
          label="Slug"
          hint="Used in the URL"
          required
          containerClassName="w-72"
        />
      </Example>
      <Example label="error">
        <Input
          label="Email"
          defaultValue="not-an-email"
          error="Invalid email address"
          containerClassName="w-72"
        />
      </Example>
      <Example label='disabled / type="password"'>
        <Input label="Disabled" defaultValue="Can't edit" disabled containerClassName="w-72" />
        <Input label="Password" type="password" defaultValue="secret" containerClassName="w-72" />
      </Example>
      <Example label="interactive: controlled value + live error">
        <Input
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={emailError}
          hint="Type something without @"
          containerClassName="w-72"
        />
      </Example>
    </Section>
  );
}

function TextareaSection() {
  const [content, setContent] = useState("");
  const max = 200;

  return (
    <Section title="Textarea" description="Same API as Input, plus rows.">
      <Example label="label / rows={4}">
        <Textarea label="Content" placeholder="Write your post..." containerClassName="w-96" />
      </Example>
      <Example label="error">
        <Textarea label="Comment" error="Content is required" containerClassName="w-96" />
      </Example>
      <Example label="interactive: character counter via hint">
        <Textarea
          label="Comment"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          maxLength={max}
          hint={`${content.length}/${max} characters`}
          containerClassName="w-96"
        />
      </Example>
    </Section>
  );
}

function CheckboxSection() {
  const [published, setPublished] = useState(false);

  return (
    <Section title="Checkbox" description="Label is required, description is optional.">
      <Example label="unchecked / defaultChecked / disabled">
        <Checkbox label="Unchecked" />
        <Checkbox label="Checked" defaultChecked />
        <Checkbox label="Disabled" disabled />
      </Example>
      <Example label="interactive: controlled with description">
        <div className="flex flex-col gap-3">
          <Checkbox
            label="Published"
            description="Visible to readers on the blog"
            checked={published}
            onChange={(e) => setPublished(e.target.checked)}
          />
          <Badge variant={published ? "success" : "warning"}>
            {published ? "Published" : "Draft"}
          </Badge>
        </div>
      </Example>
    </Section>
  );
}

function FormFieldSection() {
  return (
    <Section
      title="FormField"
      description="The wrapper Input and Textarea use. Wrap any control, like a native select, to get the same label and error layout."
    >
      <Example label="<FormField> around a <select>">
        <FormField id="status" label="Status" hint="Choose a filter" className="w-72">
          <select
            id="status"
            aria-describedby="status-hint"
            className="h-10 rounded-md border border-parchment-400 bg-white/70 px-3 text-sm"
          >
            <option>All posts</option>
            <option>Published</option>
            <option>Drafts</option>
          </select>
        </FormField>
      </Example>
    </Section>
  );
}

function BadgeSection() {
  return (
    <Section title="Badge" description="Small status labels.">
      <Example label='variant="neutral | success | warning | danger"'>
        <Badge>Neutral</Badge>
        <Badge variant="success">Published</Badge>
        <Badge variant="warning">Draft</Badge>
        <Badge variant="danger">Deleted</Badge>
      </Example>
    </Section>
  );
}

function AlertSection() {
  const [visible, setVisible] = useState(true);

  return (
    <Section
      title="Alert"
      description='Errors use role="alert" so screen readers announce them immediately.'
    >
      <Example label='variant="info | success | error"'>
        <div className="flex w-full flex-col gap-3">
          <Alert title="Heads up">Drafts are only visible to you.</Alert>
          <Alert variant="success" title="Post saved">
            Your changes are live.
          </Alert>
          <Alert variant="error" title="Login failed">
            Invalid email or password.
          </Alert>
          <Alert variant="error">Only children, no title.</Alert>
        </div>
      </Example>
      <Example label="interactive: conditional rendering">
        <div className="flex w-full flex-col gap-3">
          {visible && (
            <Alert variant="success" title="Comment deleted">
              The comment was removed.
            </Alert>
          )}
          <Button
            variant="secondary"
            size="sm"
            className="self-start"
            onClick={() => setVisible((v) => !v)}
          >
            {visible ? "Dismiss" : "Show again"}
          </Button>
        </div>
      </Example>
    </Section>
  );
}

function SpinnerSection() {
  return (
    <Section
      title="Spinner"
      description="Uses currentColor, so it takes the text color of its parent."
    >
      <Example label='size="sm | md | lg"'>
        <Spinner size="sm" />
        <Spinner size="md" />
        <Spinner size="lg" />
      </Example>
      <Example label="color via parent text color">
        <span className="text-woad-600">
          <Spinner size="lg" />
        </span>
        <span className="text-crimson-600">
          <Spinner size="lg" />
        </span>
        <span className="flex items-center gap-2 text-sm text-ink-500">
          <Spinner size="sm" label="Loading posts" /> Loading posts...
        </span>
      </Example>
    </Section>
  );
}

function CardSection() {
  return (
    <Section title="Card" description="A plain container. Accepts every div prop.">
      <Example label="default / className override">
        <Card className="w-72">Default padding (p-6)</Card>
        <Card className="w-72 p-2">className=&quot;p-2&quot; replaces p-6</Card>
      </Example>
    </Section>
  );
}

function CompositionSection() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [published, setPublished] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const titleError = submitted && !title.trim() ? "Title is required" : undefined;
  const contentError =
    submitted && !content.trim() ? "Content is required" : undefined;

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
    setSaved(false);
    if (!title.trim() || !content.trim()) return;
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setSaved(true);
    }, 1200);
  }

  return (
    <Section
      title="Composition"
      description="A mock article form built only from the components above. Submit it empty to see validation."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
            <h3 className="text-lg font-semibold">New article</h3>
            {saved && (
              <Alert variant="success" title="Article saved">
                This is only a demo, nothing was sent.
              </Alert>
            )}
            <Input
              label="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              error={titleError}
              required
            />
            <Textarea
              label="Content"
              rows={6}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              error={contentError}
              required
            />
            <Checkbox
              label="Publish now"
              description="Otherwise it is saved as a draft"
              checked={published}
              onChange={(e) => setPublished(e.target.checked)}
            />
            <div className="flex justify-end gap-3">
              <Button variant="ghost">Cancel</Button>
              <Button type="submit" isLoading={isSaving}>
                {published ? "Publish" : "Save draft"}
              </Button>
            </div>
          </form>
        </Card>
        <Card className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-lg font-semibold">{title || "Untitled article"}</h3>
            <Badge variant={published ? "success" : "warning"}>
              {published ? "Published" : "Draft"}
            </Badge>
          </div>
          <p className="whitespace-pre-wrap text-sm text-ink-500">
            {content || "Live preview of the article appears here."}
          </p>
          <div className="mt-auto flex gap-2 pt-4">
            <Button size="sm" variant="secondary">
              Edit
            </Button>
            <Button size="sm" variant="danger">
              Delete
            </Button>
          </div>
        </Card>
      </div>
    </Section>
  );
}

export function UiShowcase() {
  return (
    <div className="min-h-screen">
      <div className="mx-auto flex max-w-6xl gap-10 px-6">
        <aside className="sticky top-0 hidden h-screen w-48 shrink-0 py-10 md:block">
          <p className="text-xs font-semibold uppercase tracking-wide text-ink-500">
            Components
          </p>
          <nav className="mt-3 flex flex-col gap-1">
            {sections.map((section) => (
              <a
                key={section}
                href={`#${section}`}
                className="rounded px-2 py-1 text-sm text-ink-700 hover:bg-parchment-100"
              >
                {section}
              </a>
            ))}
          </nav>
        </aside>
        <main className="min-w-0 flex-1 py-10">
          <h1 className="text-3xl font-bold">UI Components</h1>
          <p className="mt-2 text-ink-500">
            Every component from <code>src/components/ui</code> with its props and states.
          </p>
          <ButtonSection />
          <InputSection />
          <TextareaSection />
          <CheckboxSection />
          <FormFieldSection />
          <BadgeSection />
          <AlertSection />
          <SpinnerSection />
          <CardSection />
          <CompositionSection />
        </main>
      </div>
    </div>
  );
}
