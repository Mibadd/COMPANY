import React, { useEffect, useRef } from 'react';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  children: React.ReactNode;
}

/**
 * Modal berbasis elemen <dialog> bawaan: showModal() membuat konten di belakangnya inert,
 * mengunci fokus di dalam dialog, menutup dengan Escape, dan mengembalikan fokus ke
 * elemen pemicu saat ditutup.
 */
const Modal: React.FC<ModalProps> = ({ open, onClose, labelledBy, children }) => {
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      dialog.showModal();
      return () => {
        document.body.style.overflow = prevOverflow;
        if (dialog.open) dialog.close();
      };
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={labelledBy}
      onClose={onClose}
      onClick={(e) => {
        // Klik pada area backdrop (di luar panel) menutup dialog.
        if (e.target === e.currentTarget) onClose();
      }}
      className="m-auto p-0 outline-none bg-transparent max-w-2xl w-[calc(100%-2rem)] sm:w-[calc(100%-3rem)] max-h-[90vh] overflow-visible backdrop:bg-ink/80 backdrop:backdrop-blur-sm"
    >
      {open && (
        <div className="bg-paper text-ink rounded-2xl w-full max-h-[90vh] overflow-y-auto shadow-stage">
          {children}
        </div>
      )}
    </dialog>
  );
};

export default Modal;
