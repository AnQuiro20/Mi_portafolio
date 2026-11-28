import { cn } from "@/lib/cn";
import styles from "@/components/ui/Toast.module.css";

/** Aviso breve en la parte inferior. Se controla con el hook useToast. */
export function Toast({ message }: { message: string | null }) {
  return (
    <div className={cn(styles.toast, message && styles.visible)} role="status" aria-live="polite">
      {message}
    </div>
  );
}
