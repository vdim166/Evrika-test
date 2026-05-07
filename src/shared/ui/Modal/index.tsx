import { useEffect, type ReactNode } from "react";
import { createPortal } from "react-dom";
import styles from "./styles.module.scss";
import { CrossIcon } from "../icons/CrossIcon";

type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
};

export const Modal = ({ isOpen, onClose, children }: ModalProps) => {
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [onClose]);

  if (!isOpen) return null;

  return createPortal(
    <div className={styles.overlay} onClick={onClose}>
      <div
        className={styles.modal}
        onClick={(event) => event.stopPropagation()}
      >
        <button className={styles.cross} onClick={onClose}>
          <CrossIcon />
        </button>
        {children}
      </div>
    </div>,
    document.body,
  );
};
