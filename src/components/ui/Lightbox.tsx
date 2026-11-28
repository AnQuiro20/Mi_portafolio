"use client";

import { useRef } from "react";
import { FaXmark } from "react-icons/fa6";
import { useDialogBehavior } from "@/hooks/useDialogBehavior";
import styles from "@/components/ui/Lightbox.module.css";

interface LightboxProps {
  image: { src: string; alt: string } | null;
  closeLabel: string;
  onClose: () => void;
}

/** Visor de imagen a pantalla completa. Se cierra con Escape o clic fuera de la imagen. */
export function Lightbox({ image, closeLabel, onClose }: LightboxProps) {
  const closeButton = useRef<HTMLButtonElement>(null);
  useDialogBehavior(image !== null, onClose, closeButton);

  if (!image) return null;

  return (
    <div
      className={styles.backdrop}
      role="dialog"
      aria-modal="true"
      aria-label={image.alt}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <button ref={closeButton} type="button" className={styles.close} aria-label={closeLabel} onClick={onClose}>
        <FaXmark aria-hidden />
      </button>
      {/* Certificados en /public: se muestran tal cual, sin optimización. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={image.src} alt={image.alt} className={styles.image} />
    </div>
  );
}
