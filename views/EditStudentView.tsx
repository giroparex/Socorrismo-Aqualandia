
import React from 'react';

interface EditStudentViewProps {
  onBack: () => void;
  studentId?: string;
}

const EditStudentView: React.FC<EditStudentViewProps> = ({ onBack, studentId }) => {
  return (
    <div className="h-full flex flex-col bg-background-dark overflow-hidden">
      <header className="flex items-center justify-between px-4 py-3 border-b border-white/5 bg-background-dark/80 ios-blur sticky top-0 z-10">
        <button 
          onClick={onBack}
          className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-slate-800 transition-colors"
        >
          <span className="material-symbols-outlined text-xl">arrow_back_ios_new</span>
        </button>
        <h1 className="text-lg font-bold tracking-tight text-white">Editar Datos</h1>
        <button className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-slate-800 transition-colors">
          <span className="material-symbols-outlined text-2xl">more_vert</span>
        </button>
      </header>

      <main className="flex-1 overflow-y-auto px-4 pt-8 pb-32">
        <div className="flex flex-col items-center mb-8">
          <div className="relative group">
            <div className="h-32 w-32 rounded-full border-4 border-slate-800 shadow-2xl overflow-hidden bg-slate-700">
              <img 
                src="https://picsum.photos/seed/mateo/300/300" 
                alt="Profile" 
                className="w-full h-full object-cover" 
              />
            </div>
            <button className="absolute bottom-0 right-0 h-10 w-10 bg-primary text-white rounded-full border-2 border-background-dark flex items-center justify-center shadow-lg active:scale-95 transition-transform">
              <span className="material-symbols-outlined text-xl">photo_camera</span>
            </button>
          </div>
          <p className="mt-3 text-[11px] font-bold text-slate-500 uppercase tracking-widest">Toca para cambiar foto</p>
        </div>

        <div className="space-y-6">
          <div className="flex flex-col gap-2">
            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest px-1">Nombre Completo</label>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">person</span>
              <input 
                className="w-full pl-12 pr-4 py-3.5 bg-surface-dark border border-white/5 rounded-2xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all text-white text-sm" 
                type="text" 
                defaultValue="Mateo Rodriguez Silva" 
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest px-1">Dirección Completa</label>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-4 top-4 text-slate-500">location_on</span>
              <textarea 
                className="w-full pl-12 pr-4 py-3.5 bg-surface-dark border border-white/5 rounded-2xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all text-white text-sm resize-none" 
                rows={2}
                defaultValue="Calle de las Flores 24, Portal A, 3º Izquierda. 28014, Madrid"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest px-1">Nacimiento</label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">calendar_today</span>
                <input 
                  className="w-full pl-12 pr-4 py-3.5 bg-surface-dark border border-white/5 rounded-2xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all text-white text-sm" 
                  type="date" 
                  defaultValue="2010-05-14" 
                />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest px-1">Teléfono</label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">call</span>
                <input 
                  className="w-full pl-12 pr-4 py-3.5 bg-surface-dark border border-white/5 rounded-2xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all text-white text-sm" 
                  type="tel" 
                  defaultValue="+34 600 123 456" 
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest px-1">Email de contacto</label>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">mail</span>
              <input 
                className="w-full pl-12 pr-4 py-3.5 bg-surface-dark border border-white/5 rounded-2xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all text-white text-sm" 
                type="email" 
                defaultValue="m.rodriguez@email.com" 
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest px-1">Observaciones Médicas</label>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-4 top-4 text-slate-500">medical_services</span>
              <textarea 
                className="w-full pl-12 pr-4 py-3.5 bg-surface-dark border border-white/5 rounded-2xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all text-white text-sm resize-none" 
                rows={4}
                placeholder="Alergias, medicación o cuidados especiales..."
                defaultValue="El alumno presenta alergia estacional. No requiere medicación especial. Apto para actividad física intensa."
              />
            </div>
          </div>
        </div>
      </main>

      <footer className="absolute bottom-0 left-0 right-0 bg-background-dark/90 ios-blur border-t border-white/5 p-4 pb-10 flex gap-3 z-20">
        <button 
          onClick={onBack}
          className="flex-1 py-3.5 px-6 rounded-2xl border border-white/10 text-slate-300 font-bold active:bg-slate-800 transition-colors"
        >
          Descartar
        </button>
        <button 
          onClick={onBack}
          className="flex-[2] py-3.5 px-6 rounded-2xl bg-primary text-white font-bold shadow-lg shadow-primary/30 active:scale-[0.98] transition-all"
        >
          Guardar Cambios
        </button>
      </footer>
    </div>
  );
};

export default EditStudentView;
