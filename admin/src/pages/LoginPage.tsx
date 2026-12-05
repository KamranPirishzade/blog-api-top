import { useActionState } from "react";
import { useNavigate } from "react-router";
import { z } from "zod";
import { Alert, Button, Input } from "@/components/ui";
import { ROUTES } from "@/constants/routes.ts";
import { useLogin } from "@/hooks/useLogin.ts";
import { loginSchema } from "@/schemas/auth.ts";
import type { FormState } from "@/types/form.ts";
import { getErrorMessage } from "@/utils/getErrorMessage.ts";

type LoginState = FormState<"email" | "password">;

export function LoginPage() {
  const navigate = useNavigate();
  const login = useLogin();

  async function loginAction(_prevState: LoginState, formData: FormData): Promise<LoginState> {
    const values = { email: String(formData.get("email") ?? "") };
    const result = loginSchema.safeParse(Object.fromEntries(formData));

    if (!result.success) {
      return { values, fieldErrors: z.flattenError(result.error).fieldErrors };
    }

    try {
      await login.mutateAsync(result.data);
    } catch (error) {
      return { values, error: getErrorMessage(error) };
    }

    navigate(ROUTES.HOME, { replace: true });
    return {};
  }

  const [state, formAction, isPending] = useActionState(loginAction, {});

  return (
    <div className="flex min-h-screen sm:px-6">
      <section className="mx-auto my-auto flex w-full max-w-md flex-col gap-6 bg-white px-6 py-10 shadow-[0_12px_40px_-16px_rgb(32_39_52/0.25)] sm:rounded-sm sm:px-10">
        <h1 className="text-3xl font-bold">Admin login</h1>

        {state.error && <Alert variant="error">{state.error}</Alert>}

        <form action={formAction} noValidate className="flex flex-col gap-4">
          <Input
            name="email"
            type="email"
            label="Email"
            autoComplete="email"
            defaultValue={state.values?.email}
            error={state.fieldErrors?.email?.[0]}
            required
          />
          <Input
            name="password"
            type="password"
            label="Password"
            autoComplete="current-password"
            error={state.fieldErrors?.password?.[0]}
            required
          />
          <Button type="submit" fullWidth isLoading={isPending}>
            Log in
          </Button>
        </form>
      </section>
    </div>
  );
}
