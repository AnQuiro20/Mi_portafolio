import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";
import styles from "@/components/ui/Button.module.css";

export type ButtonVariant = "primary" | "quiet" | "gold";

interface StyleProps {
  variant?: ButtonVariant;
  icon?: ReactNode;
}

type LinkButtonProps = StyleProps &
  ComponentPropsWithoutRef<"a"> & {
    href: string;
    /** Abre en una pestaña nueva con rel seguro. */
    external?: boolean;
  };

type ActionButtonProps = StyleProps & ComponentPropsWithoutRef<"button"> & { href?: never };

export type ButtonProps = LinkButtonProps | ActionButtonProps;

function isLink(props: ButtonProps): props is LinkButtonProps {
  return typeof props.href === "string";
}

/** Botón o enlace con apariencia de botón, según reciba `href`. */
export function Button(props: ButtonProps) {
  if (isLink(props)) {
    const { variant = "primary", icon, external = false, className, children, ...anchorProps } = props;
    return (
      <a
        {...anchorProps}
        {...(external && { target: "_blank", rel: "noopener noreferrer" })}
        className={cn(styles.button, styles[variant], className)}
      >
        {icon}
        {children}
      </a>
    );
  }

  const { variant = "primary", icon, className, children, type = "button", ...buttonProps } = props;
  return (
    <button {...buttonProps} type={type} className={cn(styles.button, styles[variant], className)}>
      {icon}
      {children}
    </button>
  );
}
