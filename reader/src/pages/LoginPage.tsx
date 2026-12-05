import { useActionState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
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
  const location = useLocation();
  const login = useLogin();
  const justRegistered = location.state?.registered === true;
  const redirectTo = typeof location.state?.from === "string" ? location.state.from : ROUTES.HOME;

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

    navigate(redirectTo, { replace: true });
    return {};
  }

  const [state, formAction, isPending] = useActionState(loginAction, {});

  return (
    <section className="mx-auto flex max-w-sm flex-col gap-6">
      <h1 className="text-3xl font-bold">Log in</h1>

      {justRegistered && !state.error && (
        <Alert variant="success" title="Account created">
          You can log in now.
        </Alert>
      )}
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

      <p className="text-sm text-navy-500">
        No account yet?{" "}
        <Link
          to={ROUTES.SIGNUP}
          state={{ from: redirectTo }}
          className="font-semibold text-mint-700 underline-offset-4 hover:underline"
        >
          Sign up
        </Link>
      </p>
    </section>
  );
}
