
import React from 'react';

const AgendaView: React.FC = () => {
  const days = Array.from({ length: 7 }, (_, i) => i + 1);

  return (
    <div className="h-full flex flex-col bg-background-dark overflow-hidden">
      <header className="flex items-center justify-between p-4 pt-6 bg-background-dark/80 ios-blur sticky top-0 z-30 border-b border-white/5">
        <div className="flex items-center gap-2">
          <button className="p-2 -ml-2 text-slate-500">
            <span className="material-symbols-outlined">arrow_back_ios_new</span>
          </button>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg text-primary">
              <span className="material-symbols-outlined text-[20px] fill-1">school</span>
            </div>
            <h1 className="text-xl font-bold tracking-tight text-white">Agenda 2026</h1>
          </div>
        </div>
        <button className="p-2 text-slate-500">
          <span className="material-symbols-outlined">search</span>
        </button>
      </header>

      <main className="flex-1 overflow-y-auto pb-32">
        <div className="flex items-center justify-between px-6 py-4">
          <button className="p-2 text-slate-500"><span className="material-symbols-outlined">chevron_left</span></button>
          <div className="text-center">
            <h2 className="text-lg font-bold text-white">Marzo 2026</h2>
            <p className="text-[9px] text-slate-500 uppercase tracking-[0.2em] font-bold">Primer Semestre</p>
          </div>
          <button className="p-2 text-slate-500"><span className="material-symbols-outlined">chevron_right</span></button>
        </div>

        <div className="px-4">
          <div className="grid grid-cols-7 mb-2">
            {['DOM', 'LUN', 'MAR', 'MIÉ', 'JUE', 'VIE', 'SÁB'].map(d => (
              <span key={d} className="text-center text-[9px] font-bold text-slate-600 py-2">{d}</span>
            ))}
          </div>
          
          <div className="grid grid-cols-7 gap-px bg-white/5 border border-white/5 rounded-2xl overflow-hidden">
            <div className="aspect-square bg-card-dark p-1 flex items-center justify-center opacity-20"><span className="text-xs">28</span></div>
            <div className="aspect-square bg-card-dark p-1 flex flex-col items-center justify-between">
              <span className="text-xs font-medium mt-1 text-slate-400">1</span>
              <div className="w-1 h-1 bg-primary rounded-full mb-1"></div>
            </div>
            <div className="aspect-square bg-card-dark p-1 flex items-center justify-center text-slate-400"><span className="text-xs">2</span></div>
            <div className="aspect-square bg-card-dark p-1 flex flex-col items-center justify-between">
              <span className="text-xs font-medium mt-1 text-slate-400">3</span>
              <div className="w-1 h-1 bg-practice rounded-full mb-1"></div>
            </div>
            <div className="aspect-square bg-card-dark p-1 flex items-center justify-center text-slate-400"><span className="text-xs">4</span></div>
            <div className="aspect-square bg-primary/20 p-1 flex flex-col items-center justify-between border-2 border-primary rounded-xl relative">
              <span className="text-xs font-bold text-white mt-1">5</span>
              <div className="flex gap-0.5 mb-1">
                <div className="w-1 h-1 bg-white rounded-full"></div>
                <div className="w-1 h-1 bg-practice rounded-full"></div>
              </div>
            </div>
            <div className="aspect-square bg-card-dark p-1 flex items-center justify-center text-slate-400"><span className="text-xs">6</span></div>
          </div>
        </div>

        <div className="flex items-center justify-center gap-8 mt-6 py-4 px-4 bg-white/[0.02]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_rgba(59,130,246,0.6)]"></span>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Teoría</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-practice shadow-[0_0_8px_rgba(245,158,11,0.6)]"></span>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Práctica</span>
          </div>
        </div>

        <div className="p-6 space-y-8">
          <section className="bg-card-dark p-5 rounded-2xl border border-white/5 shadow-xl">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-4">Acciones para el 5 de Marzo</h3>
            <div className="grid grid-cols-2 gap-3">
              <button className="flex flex-col items-center justify-center gap-2 p-5 bg-primary/10 border border-primary/20 rounded-2xl active:scale-95 transition-all">
                <span className="material-symbols-outlined text-primary text-2xl">menu_book</span>
                <span className="text-[10px] font-bold text-primary uppercase">Teoría</span>
              </button>
              <button className="flex flex-col items-center justify-center gap-2 p-5 bg-practice/10 border border-practice/20 rounded-2xl active:scale-95 transition-all">
                <span className="material-symbols-outlined text-practice text-2xl">experiment</span>
                <span className="text-[10px] font-bold text-practice uppercase">Práctica</span>
              </button>
            </div>
          </section>

          <section className="space-y-4">
            <div className="flex items-center justify-between px-1">
              <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Notas del Día</h3>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="text-[9px] text-slate-500 font-bold uppercase">Auto-guardado</span>
              </div>
            </div>
            <div className="relative">
              <textarea 
                className="w-full min-h-[160px] p-4 bg-surface-dark border border-white/5 rounded-2xl text-sm text-slate-300 focus:ring-2 focus:ring-primary/40 outline-none transition-all resize-none shadow-inner" 
                placeholder="Escribe aquí los detalles..."
              />
              <div className="absolute bottom-3 right-3">
                <button className="flex items-center gap-2 px-4 py-2 bg-white/5 text-slate-400 rounded-full text-[10px] font-bold hover:bg-primary/20 transition-all border border-white/5">
                  <span className="material-symbols-outlined text-sm">save</span>
                  Guardar Nota
                </button>
              </div>
            </div>
          </section>
        </div>
      </main>

      <div className="fixed bottom-24 left-1/2 -translate-x-1/2">
        <button className="w-14 h-14 bg-primary text-white rounded-full shadow-2xl shadow-primary/40 flex items-center justify-center transform active:scale-90 transition-all ring-4 ring-background-dark">
          <span className="material-symbols-outlined text-3xl">add</span>
        </button>
      </div>
    </div>
  );
};

export default AgendaView;
