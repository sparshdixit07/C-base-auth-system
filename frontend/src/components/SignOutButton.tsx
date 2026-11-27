"use client";

import { useFormStatus } from "react-dom";
import { logoutAction } from "@/lib/actions";
import { Button } from "./Button";
import { LogOutIcon } from "./icons";

function Inner() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" variant="secondary" loading={pending} loadingText="Signing out…">
      <LogOutIcon width={18} height={18} />
      Sign out
    </Button>
  );
}

export function SignOutButton() {
  return (
    <form action={logoutAction}>
      <Inner />
    </form>
  );
}
