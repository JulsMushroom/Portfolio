// src/shared/ui/password-gate.tsx
//
// DESIGNER-OWNED. Presentational only: a blurred, 50%-dimmed lock screen with a
// login + password form, laid over whatever it wraps. It does NOT check
// credentials or remember anything — it reports the attempt through
// `onSubmit` and shows `error` / `pending` from props. The real check lives in
// /app (SiteGate).

import { useId, useState, type FormEvent, type ReactNode } from "react";
import { LockIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Heading, Text } from "@/shared/ui/typography";

export type GateContact = { label: string; /** base64-encoded URL */ link: string };

// Deep links are stored encoded and only decoded on click, so the handle and
// phone number never appear as text or href in the page.
const DEFAULT_CONTACTS: GateContact[] = [
  { label: "Telegram", link: "aHR0cHM6Ly90Lm1lL2p1X2xlc3NfdXg=" },
  { label: "WhatsApp", link: "aHR0cHM6Ly93YS5tZS85OTU1OTk2ODYxMTE=" },
];

export type PasswordGateProps = {
  /** When false, children render normally and no overlay is shown. */
  locked?: boolean;
  title?: string;
  description?: ReactNode;
  submitLabel?: string;
  /** Messenger buttons shown under the description. */
  contacts?: GateContact[];
  /** Shown under the fields, e.g. "Wrong login or password". */
  error?: string;
  pending?: boolean;
  onSubmit?: (login: string, password: string) => void;
  children?: ReactNode;
  className?: string;
};

export function PasswordGate({
  locked = true,
  title = "Portfolio",
  description = "Contact me for access:",
  submitLabel = "Enter",
  contacts = DEFAULT_CONTACTS,
  error,
  pending = false,
  onSubmit = (login) => console.log("PasswordGate submit", login),
  children,
  className,
}: PasswordGateProps) {
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const id = useId();

  if (!locked) return <>{children}</>;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit(login.trim(), password);
  };

  return (
    <div className={cn("relative", className)}>
      {/* Page stays rendered underneath (so the blur shows real content) but
          is unreachable by keyboard, pointer and screen readers. */}
      <div inert aria-hidden className="pointer-events-none select-none">
        {children}
      </div>

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${id}-title`}
        aria-describedby={`${id}-desc`}
        className="fixed inset-0 z-50 flex items-center justify-center bg-scrim/50 p-4 backdrop-blur-md"
      >
        <Card className="w-full max-w-sm">
          <CardHeader className="gap-3">
            <LockIcon className="size-5 text-muted-foreground" aria-hidden />
            <Heading level={3} as="h2" id={`${id}-title`}>
              {title}
            </Heading>
            <Text variant="muted" id={`${id}-desc`}>
              {description}
            </Text>
            {contacts.length > 0 && (
              <div className="flex gap-2">
                {contacts.map((c) => (
                  <Button
                    key={c.label}
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => window.open(atob(c.link), "_blank", "noopener")}
                  >
                    {c.label}
                  </Button>
                ))}
              </div>
            )}
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} noValidate>
              <FieldGroup>
                <Field data-invalid={error ? true : undefined}>
                  <FieldLabel htmlFor={`${id}-login`}>Login</FieldLabel>
                  <Input
                    id={`${id}-login`}
                    name="username"
                    autoComplete="username"
                    autoFocus
                    required
                    value={login}
                    onChange={(e) => setLogin(e.target.value)}
                    aria-invalid={error ? true : undefined}
                  />
                </Field>
                <Field data-invalid={error ? true : undefined}>
                  <FieldLabel htmlFor={`${id}-password`}>Password</FieldLabel>
                  <Input
                    id={`${id}-password`}
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    aria-invalid={error ? true : undefined}
                  />
                  {error && <FieldError>{error}</FieldError>}
                </Field>
                <Button
                  type="submit"
                  className="w-full"
                  disabled={pending || !login.trim() || !password}
                >
                  {submitLabel}
                </Button>
              </FieldGroup>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
