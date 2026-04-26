interface CounterDisplayProps {
  value: number;
}

export function CounterDisplay({ value }: CounterDisplayProps) {
  return (
    <div className="w-full flex flex-col items-center justify-center py-16 mb-8 relative">
      <span className="text-on-surface-variant text-[12px] font-medium tracking-widest uppercase mb-4">
        Mevcut Değer
      </span>
      <div
        className="text-[96px] font-[800] leading-none text-on-surface tracking-tighter tabular-nums"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        {value}
      </div>
    </div>
  );
}
