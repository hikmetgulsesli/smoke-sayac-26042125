import { useEffect } from 'react';

interface ToastProps {
  message: string;
  isVisible: boolean;
  onDismiss: () => void;
  duration?: number;
}

export function Toast({ message, isVisible, onDismiss, duration = 4000 }: ToastProps) {
  useEffect(() => {
    if (!isVisible) return;
    const timer = setTimeout(() => {
      onDismiss();
    }, duration);
    return () => clearTimeout(timer);
  }, [isVisible, onDismiss, duration]);

  if (!isVisible) return null;

  return (
    <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-sm animate-fade-down">
      <div className="flex items-center gap-3 bg-error-container px-5 py-3.5 rounded-2xl shadow-[0_4px_24px_rgba(31,41,55,0.12)] border border-error-container/50 backdrop-blur-md">
        <span
          className="material-symbols-outlined text-on-error-container text-[20px]"
          style={{ fontVariationSettings: "'FILL' 1" }}
          aria-hidden="true"
        >
          error
        </span>
        <span className="font-body text-sm font-medium tracking-wide text-on-error-container">
          {message}
        </span>
      </div>
    </div>
  );
}
