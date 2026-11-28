"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import {
  sendContactMessage,
  validateContactMessage,
  type ContactField,
  type ContactMessage,
} from "@/lib/contact";

export type ContactStatus = "idle" | "invalid" | "sending" | "success" | "error";

const EMPTY_FORM: ContactMessage = { name: "", email: "", message: "" };

/** Estado, validación y envío del formulario de contacto. */
export function useContactForm() {
  const [values, setValues] = useState<ContactMessage>(EMPTY_FORM);
  const [invalidFields, setInvalidFields] = useState<ContactField[]>([]);
  const [status, setStatus] = useState<ContactStatus>("idle");

  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const field = event.target.name as ContactField;
    setValues((current) => ({ ...current, [field]: event.target.value }));
    setInvalidFields((current) => current.filter((name) => name !== field));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const invalid = validateContactMessage(values);
    setInvalidFields(invalid);
    if (invalid.length > 0) {
      setStatus("invalid");
      return;
    }

    setStatus("sending");
    try {
      await sendContactMessage(values);
      setValues(EMPTY_FORM);
      setStatus("success");
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  }

  return {
    values,
    status,
    isInvalid: (field: ContactField) => invalidFields.includes(field),
    handleChange,
    handleSubmit,
  };
}
