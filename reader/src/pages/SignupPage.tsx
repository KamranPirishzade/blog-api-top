import { useActionState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { z } from "zod";
import { Alert, Button, Input } from "@/components/ui";
import { ROUTES } from "@/constants/routes.ts";
import { useRegister } from "@/hooks/useRegister.ts";
import { registerSchema } from "@/schemas/auth.ts";
import type { FormState } from "@/types/form.ts";
import { getErrorMessage } from "@/utils/getErrorMessage.ts";

type SignupState = FormState<"name" | "email" | "password">;

export function SignupPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const register = useRegister();
  const redirectTo = typeof location.state?.from === "string" ? location.state.from : ROUTES.HOME;

  async function signupAction(_prevState: SignupState, formData: FormData): Promise<SignupState> {
    const values = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
    };
    const result = registerSchema.safeParse(Object.fromEntries(formData));

    if (!result.success) {
      return { values, fieldErrors: z.flattenError(result.error).fieldErrors };
    }

    try {
      await register.mutateAsync(result.data);
    } catch (error) {
      return { values, error: getErrorMessage(error) };
    }

    navigate(ROUTES.LOGIN, { state: { registered: true, from: redirectTo } });
    return {};
  }

  const [state, formAction, isPending] = useActionState(signupAction, {});

  return (
    <section className="mx-auto flex max-w-sm flex-col gap-6">
      <h1 className="text-3xl font-bold">Sign up</h1>

      {state.error && <Alert variant="error">{state.error}</Alert>}

      <form action={formAction} noValidate className="flex flex-col gap-4">
        <Input
          name="name"
          label="Name"
          autoComplete="name"
          hint="At least 4 characters"
          defaultValue={state.values?.name}
          error={state.fieldErrors?.name?.[0]}
          required
        />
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
          autoComplete="new-password"
          hint="At least 6 characters"
          error={state.fieldErrors?.password?.[0]}
          required
        />
        <Button type="submit" fullWidth isLoading={isPending}>
          Create account
        </Button>
      </form>

      <p className="text-sm text-navy-500">
        Already have an account?{" "}
        <Link
          to={ROUTES.LOGIN}
          state={{ from: redirectTo }}
          className="font-semibold text-mint-700 underline-offset-4 hover:underline"
        >
          Log in
        </Link>
      </p>
    </section>
  );
}
