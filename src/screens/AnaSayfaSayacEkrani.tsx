// AUTO-GENERATED from Stitch — Layout and CSS preserved
// Screen: Ana Sayfa (Sayaç Ekranı)
// Functional state and handlers added per story requirements

import { useState, useCallback } from 'react';
import { useCounter } from '../hooks/useCounter';
import { CounterDisplay } from '../components/CounterDisplay/CounterDisplay';
import { CounterControls } from '../components/CounterControls/CounterControls';
import { ResetConfirmModal } from '../components/ResetConfirmModal/ResetConfirmModal';
import { Toast } from '../components/Toast/Toast';

interface AnaSayfaSayacEkraniProps {}

export function AnaSayfaSayacEkrani(props: AnaSayfaSayacEkraniProps) {
  const counter = useCounter();
  const [activeTab, setActiveTab] = useState<'home' | 'stats' | 'settings'>('home');
  const [showStats, setShowStats] = useState(false);

  const handleHistoryClick = useCallback(() => {
    setShowStats((s) => !s);
  }, []);

  const handleSettingsClick = useCallback(() => {
    document.documentElement.classList.toggle('dark');
  }, []);

  const handleTabClick = useCallback((tab: 'home' | 'stats' | 'settings') => {
    setActiveTab(tab);
    if (tab === 'stats') {
      setShowStats(true);
    } else if (tab === 'settings') {
      document.documentElement.classList.toggle('dark');
      setShowStats(false);
    } else {
      setShowStats(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col font-body antialiased bg-background text-on-surface">
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-[#FCF9EF]/80 dark:bg-zinc-900/80 backdrop-blur-3xl shadow-[0_4px_24px_rgba(31,41,55,0.08)]">
        <div className="flex justify-between items-center h-16 px-6 max-w-full mx-auto">
          <div className="text-2xl font-extrabold tracking-tight text-[#1C1C16] dark:text-zinc-100 font-['Plus_Jakarta_Sans'] antialiased">
            Sayaç
          </div>
          <div className="flex gap-4">
            <button
              type="button"
              aria-label="Geçmiş"
              onClick={handleHistoryClick}
              className="text-[#855300] dark:text-amber-500 hover:bg-[#F59E0B]/10 transition-colors duration-300 active:scale-95 p-2 rounded-full cursor-pointer"
            >
              <span aria-hidden="true" className="material-symbols-outlined">history</span>
            </button>
            <button
              type="button"
              aria-label="Ayarlar"
              onClick={handleSettingsClick}
              className="text-[#855300] dark:text-amber-500 hover:bg-[#F59E0B]/10 transition-colors duration-300 active:scale-95 p-2 rounded-full cursor-pointer"
            >
              <span aria-hidden="true" className="material-symbols-outlined">settings</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow flex items-center justify-center px-4 pt-24 pb-28">
        <div className="w-full max-w-[400px] flex flex-col items-center">
          {/* Stats Panel */}
          {showStats && (
            <div className="w-full mb-6 p-4 bg-surface-container rounded-xl shadow-sm">
              <h3 className="text-sm font-semibold text-on-surface-variant mb-2">İstatistik</h3>
              <div className="flex justify-between text-sm">
                <span>Mevcut Değer:</span>
                <span className="font-bold text-primary">{counter.value}</span>
              </div>
            </div>
          )}

          {/* Counter Display Area */}
          <CounterDisplay value={counter.value} />

          {/* Action Buttons */}
          <CounterControls
            onIncrement={counter.increment}
            onDecrement={counter.decrement}
            onReset={counter.openResetModal}
          />
        </div>
      </main>

      {/* Reset Confirmation Modal */}
      <ResetConfirmModal
        isOpen={counter.isResetModalOpen}
        onConfirm={counter.reset}
        onCancel={counter.closeResetModal}
      />

      {/* Error Toast */}
      <Toast
        message={counter.error ?? 'Bir hata oluştu.'}
        isVisible={!!counter.error}
        onDismiss={counter.clearError}
      />

      {/* Mobile BottomNav */}
      <nav className="fixed bottom-0 w-full z-50 rounded-t-[32px] bg-[#FCF9EF]/80 dark:bg-zinc-900/80 backdrop-blur-3xl shadow-[0_-4px_24px_rgba(31,41,55,0.08)] md:hidden block">
        <div className="flex justify-around items-center h-20 px-4 pb-2">
          <button
            type="button"
            aria-label="Ana Sayfa"
            onClick={() => handleTabClick('home')}
            className={`flex flex-col items-center justify-center rounded-2xl px-6 py-2 active:scale-90 transition-transform cursor-pointer ${
              activeTab === 'home'
                ? 'bg-[#F59E0B] text-white'
                : 'text-[#1C1C16]/60 hover:bg-[#F59E0B]/5'
            }`}
          >
            <span
              className="material-symbols-outlined mb-1 text-[24px]"
              style={activeTab === 'home' ? { fontVariationSettings: "'FILL' 1" } : undefined}
            >
              home
            </span>
            <span className="font-['Plus_Jakarta_Sans'] text-[12px] font-medium leading-none">Ana Sayfa</span>
          </button>
          <button
            type="button"
            aria-label="İstatistik"
            onClick={() => handleTabClick('stats')}
            className={`flex flex-col items-center justify-center rounded-2xl px-6 py-2 active:scale-90 transition-transform cursor-pointer ${
              activeTab === 'stats'
                ? 'bg-[#F59E0B] text-white'
                : 'text-[#1C1C16]/60 hover:bg-[#F59E0B]/5'
            }`}
          >
            <span className="material-symbols-outlined mb-1 text-[24px]">bar_chart</span>
            <span className="font-['Plus_Jakarta_Sans'] text-[12px] font-medium leading-none">İstatistik</span>
          </button>
          <button
            type="button"
            aria-label="Ayarlar"
            onClick={() => handleTabClick('settings')}
            className={`flex flex-col items-center justify-center rounded-2xl px-6 py-2 active:scale-90 transition-transform cursor-pointer ${
              activeTab === 'settings'
                ? 'bg-[#F59E0B] text-white'
                : 'text-[#1C1C16]/60 hover:bg-[#F59E0B]/5'
            }`}
          >
            <span className="material-symbols-outlined mb-1 text-[24px]">settings</span>
            <span className="font-['Plus_Jakarta_Sans'] text-[12px] font-medium leading-none">Ayarlar</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
