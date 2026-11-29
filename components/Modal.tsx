"use client";

import { useEffect, useRef } from "react";

// Native <dialog> gives focus trapping and Escape-to-close for free.
export function Modal({
  open,
  onClose,
  labelledBy,
  id,
  children,
}: {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  id?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      id={id}
      aria-labelledby={labelledBy}
      onClose={onClose}
      className="m-0 ml-auto h-full max-h-none w-full max-w-lg overflow-y-auto bg-stone-50 p-0 text-stone-900 shadow-2xl backdrop:bg-stone-900/50 sm:rounded-l-2xl"
    >
      {children}
    </dialog>
  );
}
