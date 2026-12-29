// The primary "Get in touch" button and its dialog: write here, or message a
// messenger or an email address directly. The form has no server behind it: it
// opens the visitor's email app with the message filled in.

import { useId, useState, type ChangeEvent, type FormEvent } from "react";
import { CheckIcon, CopyIcon, MessageCircleIcon, SendIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cv } from "@/data/cv";
import { messengers, openContact } from "@/shared/ui/contact-links";
import { Text } from "@/shared/ui/typography";

const icons: Record<string, typeof SendIcon> = { Telegram: SendIcon, WhatsApp: MessageCircleIcon };

type Props = { email?: string; className?: string };

export function ContactDialog({ email = cv.email, className }: Props) {
  const [values, setValues] = useState({ name: "", email: "", work: "", help: "" });
  const [copied, setCopied] = useState(false);
  const id = useId();

  // Without clipboard access the address still reaches the visitor, as a draft.
  const copyEmail = () =>
    navigator.clipboard
      .writeText(email)
      .then(() => {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      })
      .catch(() => {
        window.location.href = `mailto:${email}`;
      });

  const bind = (key: keyof typeof values) => ({
    id: `${id}-${key}`,
    name: key,
    value: values[key],
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setValues((current) => ({ ...current, [key]: e.target.value })),
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const name = values.name.trim();
    const subject = name ? `Portfolio: message from ${name}` : "Portfolio: message";
    const body = [
      `Name: ${name}`,
      `Email: ${values.email.trim()}`,
      `What I do: ${values.work.trim()}`,
      "",
      values.help.trim(),
    ].join("\n");
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="highlight" size="xl" className={className}>
          Get in touch
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[calc(100svh-2rem)] gap-6 overflow-y-auto p-6 sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Get in touch</DialogTitle>
          <DialogDescription>Tell me a bit about yourself and what you need.</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor={`${id}-name`}>Your name</FieldLabel>
              <Input {...bind("name")} autoComplete="name" />
            </Field>
            <Field>
              <FieldLabel htmlFor={`${id}-email`}>Email</FieldLabel>
              <Input {...bind("email")} type="email" autoComplete="email" required />
            </Field>
            <Field>
              <FieldLabel htmlFor={`${id}-work`}>What do you do?</FieldLabel>
              <Input {...bind("work")} />
            </Field>
            <Field>
              <FieldLabel htmlFor={`${id}-help`}>How can I help you?</FieldLabel>
              <Textarea {...bind("help")} rows={3} required />
            </Field>
            <div className="flex flex-col gap-2">
              <Button type="submit" variant="highlight" size="xl" disabled={!values.email.trim() || !values.help.trim()}>
                Send
              </Button>
              <Text variant="muted">Opens your email app with the message ready to send.</Text>
            </div>
          </FieldGroup>
        </form>

        <div className="flex flex-col gap-3 border-t pt-6">
          <Text variant="muted">Or hit me up in a messenger if you hate forms</Text>
          <div className="flex flex-wrap gap-2">
            {messengers.map((contact) => {
              const Icon = icons[contact.label] ?? SendIcon;
              return (
                <Button
                  key={contact.label}
                  type="button"
                  variant="outline"
                  size="lg"
                  className="flex-1"
                  onClick={() => openContact(contact)}
                >
                  <Icon data-icon="inline-start" aria-hidden />
                  {contact.label}
                </Button>
              );
            })}
            <Button type="button" variant="outline" size="lg" className="flex-1" onClick={copyEmail}>
              {copied ? <CheckIcon data-icon="inline-start" aria-hidden /> : <CopyIcon data-icon="inline-start" aria-hidden />}
              <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
