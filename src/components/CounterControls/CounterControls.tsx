interface CounterControlsProps {
  onIncrement: () => void;
  onDecrement: () => void;
  onReset: () => void;
}

export function CounterControls({ onIncrement, onDecrement, onReset }: CounterControlsProps) {
  return (
    <div className="w-full flex flex-col gap-4">
      <button
        type="button"
        onClick={onIncrement}
        aria-label="Arttır"
        className="w-full bg-primary-container text-on-primary-container h-16 rounded-lg flex items-center justify-center gap-2 text-lg font-bold shadow-sm hover:opacity-90 transition-opacity active:scale-[0.98] cursor-pointer"
      >
        <span aria-hidden="true" className="material-symbols-outlined font-bold text-2xl">add</span>
        Arttır
      </button>
      <div className="flex gap-4 w-full">
        <button
          type="button"
          onClick={onDecrement}
          aria-label="Azalt"
          className="flex-1 bg-surface-container-highest text-on-surface h-14 rounded-lg flex items-center justify-center gap-2 font-semibold hover:bg-surface-variant transition-colors active:scale-[0.98] cursor-pointer"
        >
          <span aria-hidden="true" className="material-symbols-outlined">remove</span>
          Azalt
        </button>
        <button
          type="button"
          onClick={onReset}
          aria-label="Sıfırla"
          className="flex-1 bg-tertiary-container text-tertiary h-14 rounded-lg flex items-center justify-center gap-2 font-semibold hover:opacity-90 transition-opacity active:scale-[0.98] cursor-pointer"
        >
          <span aria-hidden="true" className="material-symbols-outlined">refresh</span>
          Sıfırla
        </button>
      </div>
    </div>
  );
}
