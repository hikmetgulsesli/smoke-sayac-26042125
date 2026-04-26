// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Sıfırla Onay Modalı
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Add onClick/onChange handlers to interactive elements
// 4. Replace placeholder data with props/state

import { useState } from "react";

interface SifirlaOnayModaliProps {}

export function SifirlaOnayModali(props: SifirlaOnayModaliProps) {
  return (
    <>
      {/*  Background App State (Blurred/Dimmed)  */}
      <div className="absolute inset-0 pointer-events-none filter blur-[2px] opacity-40 transition-all duration-300">
      {/*  TopAppBar Placeholder (Hidden Navigation per rules, but showing structural ghost)  */}
      <header className="fixed top-0 w-full z-10 flex justify-between items-center h-16 px-6 max-w-full mx-auto">
      <div className="text-2xl font-extrabold tracking-tight text-on-background">Sayaç</div>
      <div className="flex gap-4">
      <span className="material-symbols-outlined text-primary">history</span>
      <span className="material-symbols-outlined text-primary">settings</span>
      </div>
      </header>
      {/*  Main Counter Area Placeholder  */}
      <main className="flex-grow flex flex-col items-center justify-center h-full pt-16">
      <div className="text-[96px] font-[800] text-on-surface leading-none tracking-tighter mb-12">42</div>
      <button className="w-32 h-32 rounded-full bg-gradient-to-br from-primary-container to-[#E08F00] flex items-center justify-center shadow-[0_4px_24px_rgba(31,41,55,0.08)]">
      <span className="material-symbols-outlined text-on-primary-container text-5xl">add</span>
      </button>
      </main>
      </div>
      {/*  Modal Overlay  */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/*  Backdrop Blur (40% opacity blur of on-surface per guidelines)  */}
      <div className="absolute inset-0 bg-on-surface/40 backdrop-blur-sm"></div>
      {/*  Modal Card  */}
      <div className="relative bg-surface-container-lowest rounded-[20px] p-8 max-w-sm w-full shadow-[0_4px_24px_rgba(31,41,55,0.08)] flex flex-col gap-8 z-10">
      {/*  Modal Content  */}
      <div className="flex flex-col items-center text-center gap-4">
      <div className="w-16 h-16 rounded-full bg-tertiary-container/20 flex items-center justify-center mb-2">
      <span className="material-symbols-outlined text-tertiary text-3xl" style={{fontVariationSettings: "'FILL' 1"}}>warning</span>
      </div>
      <h2 className="text-[18px] font-[600] text-on-surface font-headline">Sıfırlama Onayı</h2>
      <p className="text-[14px] font-[400] text-on-surface-variant font-body">
                          Sayacı sıfırlamak istediğinize emin misiniz? Bu işlem geri alınamaz.
                      </p>
      </div>
      {/*  Modal Actions  */}
      <div className="flex flex-col gap-3 w-full">
      <button className="w-full py-4 px-6 rounded-lg bg-tertiary-container text-tertiary font-medium text-[14px] tracking-wide hover:bg-tertiary hover:text-on-tertiary transition-colors duration-200">
                          Sıfırla
                      </button>
      <button className="w-full py-4 px-6 rounded-lg bg-surface-container-highest text-on-surface font-medium text-[14px] tracking-wide hover:bg-surface-dim transition-colors duration-200">
                          İptal
                      </button>
      </div>
      </div>
      </div>
    </>
  );
}
