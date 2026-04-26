// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Hata Toast Mesajı
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Add onClick/onChange handlers to interactive elements
// 4. Replace placeholder data with props/state

import { useState } from "react";

interface HataToastMesajiProps {}

export function HataToastMesaji(props: HataToastMesajiProps) {
  return (
    <>
      {/*  TopAppBar  */}
      <header className="fixed top-0 w-full z-40 bg-[#FCF9EF]/80 dark:bg-zinc-900/80 backdrop-blur-3xl shadow-[0_4px_24px_rgba(31,41,55,0.08)]">
      <div className="flex justify-between items-center h-16 px-6 max-w-full mx-auto">
      <h1 className="text-2xl font-extrabold tracking-tight text-[#1C1C16] dark:text-zinc-100 font-['Plus_Jakarta_Sans'] antialiased">Sayaç</h1>
      <div className="flex gap-2">
      <button className="text-[#855300] dark:text-amber-500 hover:bg-[#F59E0B]/10 transition-colors duration-300 active:scale-95 transition-transform p-2 rounded-full grid place-items-center">
      <span className="material-symbols-outlined">history</span>
      </button>
      <button className="text-[#855300] dark:text-amber-500 hover:bg-[#F59E0B]/10 transition-colors duration-300 active:scale-95 transition-transform p-2 rounded-full grid place-items-center">
      <span className="material-symbols-outlined">settings</span>
      </button>
      </div>
      </div>
      </header>
      {/*  Error Toast  */}
      <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 animate-fade-down w-[90%] max-w-sm">
      <div className="flex items-center gap-3 bg-error-container px-5 py-3.5 rounded-2xl shadow-[0_4px_24px_rgba(31,41,55,0.12)] border border-error-container/50 backdrop-blur-md">
      <span className="material-symbols-outlined text-on-error-container text-[20px]" style={{fontVariationSettings: "'FILL' 1"}}>error</span>
      <span className="font-body text-sm font-medium tracking-wide text-on-error-container">Değer kaydedilemedi.</span>
      </div>
      </div>
      {/*  Main Content Canvas  */}
      <main className="pt-32 pb-40 px-6 min-h-screen flex flex-col items-center justify-center relative max-w-lg mx-auto">
      {/*  Context Header  */}
      <div className="text-center space-y-2 mb-8">
      <h2 className="text-3xl font-headline font-bold text-on-surface tracking-tight">Günlük Takip</h2>
      <p className="text-sm font-body text-on-surface-variant/80 tracking-wide">Bugün kaydedilen adet</p>
      </div>
      {/*  The Monumental Counter  */}
      <div className="relative flex items-center justify-center py-12 w-full">
      {/*  Tonal Depth: Ambient glow behind the number  */}
      <div className="absolute w-64 h-64 bg-surface-container-low rounded-full blur-3xl opacity-60 pointer-events-none"></div>
      {/*  The Display Value  */}
      <div className="text-[120px] leading-none font-display font-extrabold text-on-surface z-10 tracking-tighter tabular-nums selection:bg-transparent">
                      42
                  </div>
      </div>
      {/*  Primary Actions  */}
      <div className="w-full flex flex-col items-center gap-6 mt-8">
      {/*  Increment Button (Primary Focus)  */}
      <button className="w-full h-20 bg-primary-container text-on-primary-container rounded-[24px] flex items-center justify-center gap-3 shadow-[0_8px_32px_rgba(245,158,11,0.2)] hover:bg-[#F59E0B]/90 active:scale-[0.98] transition-all duration-300 group">
      <span className="material-symbols-outlined text-[32px] group-active:scale-90 transition-transform">add</span>
      <span className="font-body text-xl font-bold tracking-widest uppercase">Artır</span>
      </button>
      {/*  Reset Button (Secondary Action, Subdued)  */}
      <button className="px-6 py-3 rounded-full bg-tertiary-container/20 text-tertiary hover:bg-tertiary-container/30 active:scale-95 transition-all duration-200 flex items-center gap-2">
      <span className="material-symbols-outlined text-[18px]">refresh</span>
      <span className="font-body text-sm font-semibold tracking-wider">Sıfırla</span>
      </button>
      </div>
      </main>
      {/*  BottomNavBar (Mobile Only)  */}
      <nav className="md:hidden fixed bottom-0 w-full z-40 bg-[#FCF9EF]/80 dark:bg-zinc-900/80 backdrop-blur-3xl shadow-[0_-4px_24px_rgba(31,41,55,0.08)] rounded-t-[32px]">
      <div className="flex justify-around items-center h-20 px-4 pb-2">
      {/*  Active Tab: Ana Sayfa  */}
      <a className="flex flex-col items-center justify-center bg-[#F59E0B] text-white rounded-2xl px-6 py-2 active:scale-90 transition-transform w-24" href="#">
      <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>home</span>
      <span className="font-['Plus_Jakarta_Sans'] text-[11px] font-medium mt-1 truncate w-full text-center">Ana Sayfa</span>
      </a>
      {/*  Inactive Tab: İstatistik  */}
      <a className="flex flex-col items-center justify-center text-[#1C1C16]/60 px-4 py-2 hover:bg-[#F59E0B]/5 transition-all duration-200 active:scale-90 rounded-2xl w-24" href="#">
      <span className="material-symbols-outlined">bar_chart</span>
      <span className="font-['Plus_Jakarta_Sans'] text-[11px] font-medium mt-1 truncate w-full text-center">İstatistik</span>
      </a>
      {/*  Inactive Tab: Ayarlar  */}
      <a className="flex flex-col items-center justify-center text-[#1C1C16]/60 px-4 py-2 hover:bg-[#F59E0B]/5 transition-all duration-200 active:scale-90 rounded-2xl w-24" href="#">
      <span className="material-symbols-outlined">settings</span>
      <span className="font-['Plus_Jakarta_Sans'] text-[11px] font-medium mt-1 truncate w-full text-center">Ayarlar</span>
      </a>
      </div>
      </nav>
    </>
  );
}
