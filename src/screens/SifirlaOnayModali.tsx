// AUTO-GENERATED from Stitch — Layout and CSS preserved
// Screen: Sıfırla Onay Modalı
// Refactored as reusable modal overlay component

import { ResetConfirmModal } from '../components/ResetConfirmModal/ResetConfirmModal';

interface SifirlaOnayModaliProps {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function SifirlaOnayModali({ isOpen, onConfirm, onCancel }: SifirlaOnayModaliProps) {
  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center bg-background text-on-surface font-body">
      {/* Background App State (Blurred/Dimmed) */}
      <div className="absolute inset-0 pointer-events-none filter blur-[2px] opacity-40 transition-all duration-300">
        {/* TopAppBar Placeholder */}
        <header className="fixed top-0 w-full z-10 flex justify-between items-center h-16 px-6 max-w-full mx-auto">
          <div className="text-2xl font-extrabold tracking-tight text-on-background">Sayaç</div>
          <div className="flex gap-4">
            <span className="material-symbols-outlined text-primary">history</span>
            <span className="material-symbols-outlined text-primary">settings</span>
          </div>
        </header>
        {/* Main Counter Area Placeholder */}
        <main className="flex-grow flex flex-col items-center justify-center h-full pt-16">
          <div className="text-[96px] font-[800] text-on-surface leading-none tracking-tighter mb-12">0</div>
          <button className="w-32 h-32 rounded-full bg-gradient-to-br from-primary-container to-[#E08F00] flex items-center justify-center shadow-[0_4px_24px_rgba(31,41,55,0.08)]">
            <span className="material-symbols-outlined text-on-primary-container text-5xl">add</span>
          </button>
        </main>
      </div>

      {/* Modal Overlay */}
      {isOpen && (
        <ResetConfirmModal
          isOpen={isOpen}
          onConfirm={onConfirm}
          onCancel={onCancel}
        />
      )}
    </div>
  );
}
