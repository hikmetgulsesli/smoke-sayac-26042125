// AUTO-GENERATED from Stitch — Layout and CSS preserved
// Screen: Hata Toast Mesajı
// Refactored as reusable toast screen component

import { useState, useCallback } from 'react';
import { Toast } from '../components/Toast/Toast';

interface HataToastMesajiProps {
  message?: string;
  isVisible?: boolean;
  onDismiss?: () => void;
}

export function HataToastMesaji({
  message = 'Değer kaydedilemedi.',
  isVisible = true,
  onDismiss,
}: HataToastMesajiProps) {
  const [dismissed, setDismissed] = useState(false);
  const [showStats, setShowStats] = useState(false);

  const handleDismiss = useCallback(() => {
    setDismissed(true);
    onDismiss?.();
  }, [onDismiss]);

  const handleHistoryClick = useCallback(() => {
    setShowStats((s) => !s);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSettingsClick = useCallback(() => {
    document.documentElement.classList.toggle('dark');
  }, []);

  const visible = isVisible && !dismissed;

  return (
    <div className="font-body antialiased min-h-screen relative selection:bg-primary-container selection:text-on-primary-container overflow-x-hidden bg-background text-on-surface">
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-40 bg-[#FCF9EF]/80 dark:bg-zinc-900/80 backdrop-blur-3xl shadow-[0_4px_24px_rgba(31,41,55,0.08)]">
        <div className="flex justify-between items-center h-16 px-6 max-w-full mx-auto">
          <h1 className="text-2xl font-extrabold tracking-tight text-[#1C1C16] dark:text-zinc-100 font-['Plus_Jakarta_Sans'] antialiased">Sayaç</h1>
          <div className="flex gap-2">
            <button
              type="button"
              aria-label="Geçmiş"
              onClick={handleHistoryClick}
              className="text-[#855300] dark:text-amber-500 hover:bg-[#F59E0B]/10 transition-colors duration-300 active:scale-95 p-2 rounded-full grid place-items-center cursor-pointer"
            >
              <span className="material-symbols-outlined">history</span>
            </button>
            <button
              type="button"
              aria-label="Ayarlar"
              onClick={handleSettingsClick}
              className="text-[#855300] dark:text-amber-500 hover:bg-[#F59E0B]/10 transition-colors duration-300 active:scale-95 p-2 rounded-full grid place-items-center cursor-pointer"
            >
              <span className="material-symbols-outlined">settings</span>
            </button>
          </div>
        </div>
      </header>

      {/* Error Toast */}
      <Toast message={message} isVisible={visible} onDismiss={handleDismiss} />

      {/* Main Content Canvas */}
      <main className="pt-32 pb-40 px-6 min-h-screen flex flex-col items-center justify-center relative max-w-lg mx-auto">
        {/* Context Header */}
        <div className="text-center space-y-2 mb-8">
          <h2 className="text-3xl font-headline font-bold text-on-surface tracking-tight">Günlük Takip</h2>
          <p className="text-sm font-body text-on-surface-variant/80 tracking-wide">Bugün kaydedilen adet</p>
        </div>
        {/* Stats Panel */}
        {showStats && (
          <div className="w-full mb-6 p-4 bg-surface-container rounded-xl shadow-sm">
            <h3 className="text-sm font-semibold text-on-surface-variant mb-2">İstatistik</h3>
            <div className="flex justify-between text-sm">
              <span>Mevcut Değer:</span>
              <span className="font-bold text-primary">0</span>
            </div>
          </div>
        )}
        {/* The Monumental Counter */}
        <div className="relative flex items-center justify-center py-12 w-full">
          {/* Tonal Depth: Ambient glow behind the number */}
          <div className="absolute w-64 h-64 bg-surface-container-low rounded-full blur-3xl opacity-60 pointer-events-none"></div>
          {/* The Display Value */}
          <div className="text-[120px] leading-none font-display font-extrabold text-on-surface z-10 tracking-tighter tabular-nums selection:bg-transparent">
            0
          </div>
        </div>
        {/* Primary Actions */}
        <div className="w-full flex flex-col items-center gap-6 mt-8">
          {/* Increment Button (Primary Focus) */}
          <button
            type="button"
            aria-label="Artır"
            className="w-full h-20 bg-primary-container text-on-primary-container rounded-[24px] flex items-center justify-center gap-3 shadow-[0_8px_32px_rgba(245,158,11,0.2)] hover:bg-[#F59E0B]/90 active:scale-[0.98] transition-all duration-300 group cursor-pointer"
          >
            <span className="material-symbols-outlined text-[32px] group-active:scale-90 transition-transform">add</span>
            <span className="font-body text-xl font-bold tracking-widest uppercase">Artır</span>
          </button>
          {/* Reset Button (Secondary Action, Subdued) */}
          <button
            type="button"
            aria-label="Sıfırla"
            className="px-6 py-3 rounded-full bg-tertiary-container/20 text-tertiary hover:bg-tertiary-container/30 active:scale-95 transition-all duration-200 flex items-center gap-2 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">refresh</span>
            <span className="font-body text-sm font-semibold tracking-wider">Sıfırla</span>
          </button>
        </div>
      </main>

      {/* BottomNavBar (Mobile Only) */}
      <nav className="md:hidden fixed bottom-0 w-full z-40 bg-[#FCF9EF]/80 dark:bg-zinc-900/80 backdrop-blur-3xl shadow-[0_-4px_24px_rgba(31,41,55,0.08)] rounded-t-[32px]">
        <div className="flex justify-around items-center h-20 px-4 pb-2">
          <button
            type="button"
            aria-label="Ana Sayfa"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex flex-col items-center justify-center bg-[#F59E0B] text-white rounded-2xl px-6 py-2 active:scale-90 transition-transform w-24 cursor-pointer"
          >
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>home</span>
            <span className="font-['Plus_Jakarta_Sans'] text-[11px] font-medium mt-1 truncate w-full text-center">Ana Sayfa</span>
          </button>
          <button
            type="button"
            aria-label="İstatistik"
            onClick={() => setShowStats((s) => !s)}
            className="flex flex-col items-center justify-center text-[#1C1C16]/60 px-4 py-2 hover:bg-[#F59E0B]/5 transition-all duration-200 active:scale-90 rounded-2xl w-24 cursor-pointer"
          >
            <span className="material-symbols-outlined">bar_chart</span>
            <span className="font-['Plus_Jakarta_Sans'] text-[11px] font-medium mt-1 truncate w-full text-center">İstatistik</span>
          </button>
          <button
            type="button"
            aria-label="Ayarlar"
            onClick={() => document.documentElement.classList.toggle('dark')}
            className="flex flex-col items-center justify-center text-[#1C1C16]/60 px-4 py-2 hover:bg-[#F59E0B]/5 transition-all duration-200 active:scale-90 rounded-2xl w-24 cursor-pointer"
          >
            <span className="material-symbols-outlined">settings</span>
            <span className="font-['Plus_Jakarta_Sans'] text-[11px] font-medium mt-1 truncate w-full text-center">Ayarlar</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
