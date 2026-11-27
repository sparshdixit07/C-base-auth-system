"use client";

import { useState, useTransition, type FormEvent } from "react";
import { registerAction } from "@/lib/actions";
import { PASSWORD_RULES, registerSchema, toFieldErrors, type FieldErrors } from "@/lib/validation";
import { Alert } from "./Alert";
import { Button } from "./Button";
import { Field } from "./Field";
import { CheckIcon } from "./icons";

type Values = { name: string; email: string; password: string };

export function RegisterForm() {
  const [values, setValues] = useState<Values>({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function update(field: keyof Values, value: string) {
    setValues((v) => ({ ...v, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
    if (formError) setFormError(null);
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setFormError(null);

    const parsed = registerSchema.safeParse(values);
    if (!parsed.success) {
      setErrors(toFieldErrors(parsed.error));
      return;
    }
    setErrors({});

    startTransition(async () => {
      // On success the server action redirects to /login, so we only get a result on failure.
      const result = await registerAction(values);
      if (result && !result.ok) {
        setFormError(result.error);
        setErrors(result.fieldErrors ?? {});
      }
    });
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      {formError && <Alert variant="error">{formError}</Alert>}

      <Field
        id="name"
        label="Full name"
        autoComplete="name"
        placeholder="Ada Lovelace"
        value={values.name}
        onChange={(e) => update("name", e.target.value)}
        error={errors.name}
        disabled={pending}
        autoFocus
      />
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
      />
      <div>
        <Field
          id="password"
          label="Password"
          type="password"
          autoComplete="new-password"
          placeholder="Create a password"
          value={values.password}
          onChange={(e) => update("password", e.target.value)}
          error={errors.password}
          disabled={pending}
        />
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5" aria-label="Password requirements">
          {PASSWORD_RULES.map((rule) => {
            const met = rule.test(values.password);
            return (
              <li
                key={rule.id}
                className={`flex items-center gap-1.5 text-xs transition-colors ${
                  met ? "text-success" : "text-muted"
                }`}
              >
                <span
                  className={`flex h-4 w-4 items-center justify-center rounded-full border transition-colors ${
                    met ? "border-success bg-success text-white" : "border-line bg-white"
                  }`}
                >
                  {met && <CheckIcon width={10} height={10} strokeWidth={3} />}
                </span>
                {rule.label}
                <span className="sr-only">{met ? " (met)" : " (not met yet)"}</span>
              </li>
            );
          })}
        </ul>
      </div>

      <Button type="submit" size="lg" className="w-full" loading={pending} loadingText="Creating account…">
        Create account
      </Button>
    </form>
  );
}
