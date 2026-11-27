import type { ReactNode } from "react";
import { AlertIcon, CheckIcon } from "./icons";

export function Alert({
  variant,
  children,
}: {
  variant: "error" | "success";
  children: ReactNode;
}) {
  const isError = variant === "error";
  return (
    <div
      role={isError ? "alert" : "status"}
      className={`alert-in flex items-start gap-3 rounded-lg border px-4 py-3 text-sm leading-snug ${
        isError
          ? "border-danger/25 bg-danger-tint text-danger"
          : "border-success/25 bg-success-tint text-success"
      }`}
    >
      <span className="mt-px shrink-0">
        {isError ? <AlertIcon width={18} height={18} /> : <CheckIcon width={18} height={18} />}
      </span>
      <span>{children}</span>
    </div>
  );
}
