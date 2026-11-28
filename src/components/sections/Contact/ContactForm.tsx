"use client";

import { Button } from "@/components/ui/Button";
import { CONTACT } from "@/constants/site";
import { useContactForm, type ContactStatus } from "@/hooks/useContactForm";
import type { Dictionary } from "@/i18n/types";
import { cn } from "@/lib/cn";
import type { ContactField } from "@/lib/contact";
import { formatMessage } from "@/lib/format";
import styles from "@/components/sections/Contact/Contact.module.css";

type ContactCopy = Dictionary["contact"];

function statusMessage(status: ContactStatus, copy: ContactCopy): string {
  switch (status) {
    case "invalid":
      return copy.invalid;
    case "success":
      return copy.success;
    case "error":
      return formatMessage(copy.error, { email: CONTACT.email });
    default:
      return "";
  }
}

export function ContactForm({ copy }: { copy: ContactCopy }) {
  const { values, status, isInvalid, handleChange, handleSubmit } = useContactForm();
  const isSending = status === "sending";

  const fieldProps = (name: ContactField) => ({
    name,
    value: values[name],
    onChange: handleChange,
    required: true,
    "aria-invalid": isInvalid(name) || undefined,
  });

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.row}>
        <label className={cn(styles.field, isInvalid("name") && styles.invalid)}>
          <span>{copy.nameLabel}</span>
          <input type="text" autoComplete="name" {...fieldProps("name")} />
        </label>
        <label className={cn(styles.field, isInvalid("email") && styles.invalid)}>
          <span>{copy.emailLabel}</span>
          <input type="email" autoComplete="email" {...fieldProps("email")} />
        </label>
      </div>
      <label className={cn(styles.field, isInvalid("message") && styles.invalid)}>
        <span>{copy.messageLabel}</span>
        <textarea rows={4} {...fieldProps("message")} />
      </label>

      <Button type="submit" variant="gold" disabled={isSending} className={styles.submit}>
        {isSending ? copy.sending : copy.submit}
      </Button>
      <p
        className={cn(styles.status, status === "success" && styles.ok, (status === "error" || status === "invalid") && styles.err)}
        role="status"
        aria-live="polite"
      >
        {statusMessage(status, copy)}
      </p>
    </form>
  );
}
