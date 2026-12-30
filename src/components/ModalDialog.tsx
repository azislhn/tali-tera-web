import { useEffect, useId, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';

interface ModalDialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  maxWidthClass?: string;
  children: ReactNode;
}

export function ModalDialog({
  open,
  onClose,
  title,
  subtitle,
  maxWidthClass = 'max-w-4xl',
  children,
}: ModalDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      if (!dialog.open) {
        dialog.showModal();
      }
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = previousOverflow;
      };
    }

    if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        // Light-dismiss only when clicking the backdrop outside the inner panel
        if (event.target === dialogRef.current) {
          onClose();
        }
      }}
      className={`m-auto w-[calc(100%-1.5rem)] ${maxWidthClass} max-h-[92vh] overflow-hidden rounded-2xl border border-slate-200 bg-white p-0 text-left shadow-modal`}
    >
      {open && (
        <div className="flex max-h-[92vh] flex-col">
          <div className="flex items-start justify-between gap-4 border-b border-slate-200 bg-surface-soft px-5 py-4 sm:px-6">
            <div className="min-w-0">
              <h3
                id={titleId}
                className="font-serif text-lg font-bold leading-snug text-brand-900 sm:text-xl"
              >
                {title}
              </h3>
              {subtitle && (
                <p className="mt-1 text-xs text-ink-secondary sm:text-sm">{subtitle}</p>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup jendela"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-colors hover:border-brand-300 hover:bg-brand-50 hover:text-brand-900"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="overflow-y-auto px-5 py-5 sm:px-6 sm:py-6">{children}</div>
        </div>
      )}
    </dialog>
  );
}
