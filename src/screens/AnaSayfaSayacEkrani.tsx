// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Ana Sayfa (Sayaç Ekranı)
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Add onClick/onChange handlers to interactive elements
// 4. Replace placeholder data with props/state

import { useState } from "react";

interface AnaSayfaSayacEkraniProps {}

export function AnaSayfaSayacEkrani(props: AnaSayfaSayacEkraniProps) {
  return (
    <>
      {/*  TopAppBar from JSON  */}
      <header className="fixed top-0 w-full z-50 bg-[#FCF9EF]/80 dark:bg-zinc-900/80 backdrop-blur-3xl shadow-[0_4px_24px_rgba(31,41,55,0.08)]">
      <div className="flex justify-between items-center h-16 px-6 max-w-full mx-auto">
      <div className="text-2xl font-extrabold tracking-tight text-[#1C1C16] dark:text-zinc-100 font-['Plus_Jakarta_Sans'] antialiased">Sayaç</div>
      <div className="flex gap-4">
      <button aria-label="history" className="text-[#855300] dark:text-amber-500 hover:bg-[#F59E0B]/10 transition-colors duration-300 active:scale-95 transition-transform p-2 rounded-full">
      <span aria-hidden="true" className="material-symbols-outlined">history</span>
      </button>
      <button aria-label="settings" className="text-[#855300] dark:text-amber-500 hover:bg-[#F59E0B]/10 transition-colors duration-300 active:scale-95 transition-transform p-2 rounded-full">
      <span aria-hidden="true" className="material-symbols-outlined">settings</span>
      </button>
      </div>
      </div>
      </header>
      {/*  Main Content Area  */}
      <main className="flex-grow flex items-center justify-center px-4 pt-24 pb-28">
      {/*  Center Container  */}
      <div className="w-full max-w-[400px] flex flex-col items-center">
      {/*  Counter Display Area  */}
      <div className="w-full flex flex-col items-center justify-center py-16 mb-8 relative">
      <span className="text-on-surface-variant text-[12px] font-medium tracking-widest uppercase mb-4">Mevcut Değer</span>
      <div className="text-[96px] font-[800] leading-none text-on-surface tracking-tighter">
                          42
                      </div>
      </div>
      {/*  Action Buttons  */}
      <div className="w-full flex flex-col gap-4">
      {/*  Primary Increment Button  */}
      <button className="w-full bg-primary-container text-on-primary-container h-16 rounded-lg flex items-center justify-center gap-2 text-lg font-bold shadow-sm hover:opacity-90 transition-opacity active:scale-[0.98]">
      <span aria-hidden="true" className="material-symbols-outlined font-bold text-2xl">add</span>
                          Arttır
                      </button>
      <div className="flex gap-4 w-full">
      {/*  Secondary Decrement Button  */}
      <button className="flex-1 bg-surface-container-highest text-on-surface h-14 rounded-lg flex items-center justify-center gap-2 font-semibold hover:bg-surface-variant transition-colors active:scale-[0.98]">
      <span aria-hidden="true" className="material-symbols-outlined">remove</span>
                              Azalt
                          </button>
      {/*  Reset Button  */}
      <button className="flex-1 bg-tertiary-container text-tertiary h-14 rounded-lg flex items-center justify-center gap-2 font-semibold hover:opacity-90 transition-opacity active:scale-[0.98]">
      <span aria-hidden="true" className="material-symbols-outlined">refresh</span>
                              Sıfırla
                          </button>
      </div>
      </div>
      </div>
      </main>
      {/*  BottomNavBar from JSON  */}
      <nav className="fixed bottom-0 w-full z-50 rounded-t-[32px] bg-[#FCF9EF]/80 dark:bg-zinc-900/80 backdrop-blur-3xl shadow-[0_-4px_24px_rgba(31,41,55,0.08)] hidden md:hidden">
      <div className="fixed bottom-0 w-full flex justify-around items-center h-20 pb-safe px-4">
      {/*  Ana Sayfa (Active)  */}
      <button aria-label="Ana Sayfa" className="flex flex-col items-center justify-center bg-[#F59E0B] text-white rounded-2xl px-6 py-2 active:scale-90">
      <span className="material-symbols-outlined mb-1" style={{fontVariationSettings: "'FILL' 1"}}>home</span>
      <span className="font-['Plus_Jakarta_Sans'] text-[12px] font-medium">Ana Sayfa</span>
      </button>
      {/*  İstatistik (Inactive)  */}
      <button aria-label="İstatistik" className="flex flex-col items-center justify-center text-[#1C1C16]/60 px-6 py-2 hover:bg-[#F59E0B]/5 transition-all duration-200 active:scale-90">
      <span className="material-symbols-outlined mb-1">bar_chart</span>
      <span className="font-['Plus_Jakarta_Sans'] text-[12px] font-medium">İstatistik</span>
      </button>
      {/*  Ayarlar (Inactive)  */}
      <button aria-label="Ayarlar" className="flex flex-col items-center justify-center text-[#1C1C16]/60 px-6 py-2 hover:bg-[#F59E0B]/5 transition-all duration-200 active:scale-90">
      <span className="material-symbols-outlined mb-1">settings</span>
      <span className="font-['Plus_Jakarta_Sans'] text-[12px] font-medium">Ayarlar</span>
      </button>
      </div>
      </nav>
      {/*  Mobile BottomNav override for visibility based on prompt context (Top-level destination)  */}
      <nav className="fixed bottom-0 w-full z-50 rounded-t-[32px] bg-[#FCF9EF]/80 backdrop-blur-3xl shadow-[0_-4px_24px_rgba(31,41,55,0.08)] md:hidden block">
      <div className="flex justify-around items-center h-20 px-4 pb-2">
      {/*  Ana Sayfa (Active)  */}
      <button aria-label="Ana Sayfa" className="flex flex-col items-center justify-center bg-[#F59E0B] text-white rounded-2xl px-6 py-2 active:scale-90">
      <span className="material-symbols-outlined mb-1 text-[24px]" style={{fontVariationSettings: "'FILL' 1"}}>home</span>
      <span className="font-['Plus_Jakarta_Sans'] text-[12px] font-medium leading-none">Ana Sayfa</span>
      </button>
      {/*  İstatistik (Inactive)  */}
      <button aria-label="İstatistik" className="flex flex-col items-center justify-center text-[#1C1C16]/60 px-6 py-2 hover:bg-[#F59E0B]/5 transition-all duration-200 active:scale-90">
      <span className="material-symbols-outlined mb-1 text-[24px]">bar_chart</span>
      <span className="font-['Plus_Jakarta_Sans'] text-[12px] font-medium leading-none">İstatistik</span>
      </button>
      {/*  Ayarlar (Inactive)  */}
      <button aria-label="Ayarlar" className="flex flex-col items-center justify-center text-[#1C1C16]/60 px-6 py-2 hover:bg-[#F59E0B]/5 transition-all duration-200 active:scale-90">
      <span className="material-symbols-outlined mb-1 text-[24px]">settings</span>
      <span className="font-['Plus_Jakarta_Sans'] text-[12px] font-medium leading-none">Ayarlar</span>
      </button>
      </div>
      </nav>
    </>
  );
}
