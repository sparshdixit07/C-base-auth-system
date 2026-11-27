"use client";

import { useState, useTransition, type FormEvent } from "react";
import { loginAction } from "@/lib/actions";
import { loginSchema, toFieldErrors, type FieldErrors } from "@/lib/validation";
import { Alert } from "./Alert";
import { Button } from "./Button";
import { Field } from "./Field";

export function LoginForm({
  justRegistered,
  callbackUrl,
}: {
  justRegistered: boolean;
  callbackUrl?: string;
}) {
  const [values, setValues] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function update(field: "email" | "password", value: string) {
    setValues((v) => ({ ...v, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
    if (formError) setFormError(null);
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setFormError(null);

    const parsed = loginSchema.safeParse(values);
    if (!parsed.success) {
      setErrors(toFieldErrors(parsed.error));
      return;
    }
    setErrors({});

    startTransition(async () => {
      // On success the server action redirects, so we only get a result back on failure.
      const result = await loginAction(values, callbackUrl);
      if (result && !result.ok) {
        setFormError(result.error);
        setErrors(result.fieldErrors ?? {});
      }
    });
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      {justRegistered && !formError && (
        <Alert variant="success">Account created. Sign in to continue.</Alert>
      )}
      {formError && <Alert variant="error">{formError}</Alert>}

      <Field
        id="email"
        label="Email"
        type="email"
        autoComplete="email"
        inputMode="email"
        placeholder="name@company.com"
        value={values.email}
        onChange={(e) => update("email", e.target.value)}
        error={errors.email}
        disabled={pending}
        autoFocus
      />
      <Field
        id="password"
        label="Password"
        type="password"
        autoComplete="current-password"
        placeholder="Your password"
        value={values.password}
        onChange={(e) => update("password", e.target.value)}
        error={errors.password}
        disabled={pending}
      />

      <Button type="submit" size="lg" className="w-full" loading={pending} loadingText="Signing in…">
        Sign in
      </Button>
    </form>
  );
}
