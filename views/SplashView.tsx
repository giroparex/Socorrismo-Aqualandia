
import React from 'react';

interface SplashViewProps {
  onEnter: () => void;
}

const SplashView: React.FC<SplashViewProps> = ({ onEnter }) => {
  return (
    <div className="h-full flex flex-col aquatic-gradient overflow-hidden">
      <header className="flex items-center justify-center pt-24 pb-12 px-6">
        <h1 className="text-white text-[32px] font-bold leading-tight tracking-tight text-center">
          Socorrismo<br />Aqualandia
        </h1>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-8">
        <div className="relative flex items-center justify-center w-56 h-56">
          <div className="absolute inset-0 bg-primary/20 blur-[60px] rounded-full"></div>
          <div className="relative z-10 flex items-center justify-center w-44 h-44 border-4 border-white/20 rounded-full">
            <div className="flex items-center justify-center w-36 h-36 bg-primary rounded-full shadow-2xl shadow-primary/50">
              <span className="material-symbols-outlined text-white text-7xl font-light" style={{ fontVariationSettings: "'FILL' 0, 'wght' 200, 'GRAD' 0, 'opsz' 48" }}>
                waves
              </span>
            </div>
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1 w-10 h-3.5 bg-white rounded-full"></div>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1 w-10 h-3.5 bg-white rounded-full"></div>
          </div>
        </div>
        <p className="mt-16 text-blue-200/60 text-center text-[11px] font-medium tracking-widest uppercase">
          Gestión de Cursos Profesionales
        </p>
      </main>

      <footer className="flex flex-col gap-8 px-8 pb-16">
        <button 
          onClick={onEnter}
          className="flex h-15 w-full items-center justify-center rounded-2xl bg-primary text-white text-lg font-bold tracking-wide shadow-xl active:scale-[0.98] transition-transform"
        >
          Entrar
        </button>
        <p className="text-white/40 text-[10px] font-normal text-center tracking-widest uppercase">
          Design by Juan García
        </p>
      </footer>

      {/* Background Decorative Element */}
      <div className="absolute bottom-0 left-0 w-full h-1/4 opacity-10 pointer-events-none">
        <svg className="w-full h-full" viewBox="0 0 1440 320" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,192L48,197.3C96,203,192,213,288,192C384,171,480,117,576,117.3C672,117,768,171,864,192C960,213,1056,203,1152,181.3C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z" fill="#0d6cf2" fillOpacity="1"></path>
        </svg>
      </div>
    </div>
  );
};

export default SplashView;
