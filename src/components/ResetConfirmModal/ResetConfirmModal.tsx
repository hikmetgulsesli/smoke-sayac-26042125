interface ResetConfirmModalProps {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ResetConfirmModal({ isOpen, onConfirm, onCancel }: ResetConfirmModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-on-surface/40 backdrop-blur-sm"
        onClick={onCancel}
        role="presentation"
      />
      <div
        className="relative bg-surface-container-lowest rounded-[20px] p-8 max-w-sm w-full shadow-[0_4px_24px_rgba(31,41,55,0.08)] flex flex-col gap-8 z-10"
        role="dialog"
        aria-modal="true"
        aria-labelledby="reset-modal-title"
      >
        <div className="flex flex-col items-center text-center gap-4">
          <div className="w-16 h-16 rounded-full bg-tertiary-container/20 flex items-center justify-center mb-2">
            <span
              className="material-symbols-outlined text-tertiary text-3xl"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              warning
            </span>
          </div>
          <h2 id="reset-modal-title" className="text-[18px] font-[600] text-on-surface font-headline">
            Sıfırlama Onayı
          </h2>
          <p className="text-[14px] font-[400] text-on-surface-variant font-body">
            Sayacı sıfırlamak istediğinize emin misiniz? Bu işlem geri alınamaz.
          </p>
        </div>
        <div className="flex flex-col gap-3 w-full">
          <button
            type="button"
            onClick={onConfirm}
            className="w-full py-4 px-6 rounded-lg bg-tertiary-container text-tertiary font-medium text-[14px] tracking-wide hover:bg-tertiary hover:text-on-tertiary transition-colors duration-200 cursor-pointer"
          >
            Sıfırla
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="w-full py-4 px-6 rounded-lg bg-surface-container-highest text-on-surface font-medium text-[14px] tracking-wide hover:bg-surface-dim transition-colors duration-200 cursor-pointer"
          >
            İptal
          </button>
        </div>
      </div>
    </div>
  );
}
