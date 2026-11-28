import { Fragment } from "react";
import type { RichText as RichTextValue } from "@/i18n/types";

/** Muestra el texto convirtiendo los fragmentos entre `backticks` en <code>. */
export function RichText({ text }: { text: RichTextValue }) {
  const parts = text.split("`");
  return (
    <>
      {parts.map((part, index) =>
        index % 2 === 1 ? <code key={index}>{part}</code> : <Fragment key={index}>{part}</Fragment>,
      )}
    </>
  );
}
