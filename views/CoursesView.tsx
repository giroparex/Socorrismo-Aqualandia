
import React, { useState } from 'react';
import { Course } from '../types';

interface CoursesViewProps {
  onEditStudent: (id: string) => void;
}

const COURSES: Course[] = [
  { id: '1', name: 'Matemáticas 101', section: 'Sección A', studentsCount: 25, schedule: 'Lun - Mié 08:00', color: 'bg-blue-500' },
  { id: '2', name: 'Física Avanzada', section: 'Lab 4', studentsCount: 18, schedule: 'Sáb 10:00 - 12:00', color: 'bg-purple-500' },
  { id: '3', name: 'Literatura', section: 'Humanidades', studentsCount: 30, schedule: 'Dom 09:00', color: 'bg-emerald-500' },
  { id: '4', name: 'Historia del Arte', section: 'Auditorio', studentsCount: 22, schedule: 'Jue 15:00', color: 'bg-amber-500' },
];

const CoursesView: React.FC<CoursesViewProps> = ({ onEditStudent }) => {
  return (
    <div className="h-full flex flex-col bg-background-dark">
      <header className="sticky top-0 z-40 bg-background-dark/80 ios-blur p-4 pb-2">
        <div className="flex items-center justify-between mb-2">
          <div className="flex size-10 items-center justify-center rounded-full bg-primary/10 border border-primary/20">
            <span className="material-symbols-outlined text-primary text-[24px]">account_circle</span>
          </div>
          <button className="flex items-center justify-center rounded-lg h-10 w-10 bg-slate-800 text-slate-300">
            <span className="material-symbols-outlined">search</span>
          </button>
        </div>
        <h1 className="text-[32px] font-bold tracking-tight text-white px-1">CURSOS</h1>
      </header>

      <main className="flex-1 overflow-y-auto p-4 pt-2">
        <div className="grid grid-cols-2 gap-4">
          {COURSES.map((course) => (
            <div key={course.id} className="bg-card-dark rounded-2xl overflow-hidden border border-white/5 flex flex-col shadow-lg">
              <div className={`h-2 w-full ${course.color}`}></div>
              <div className="p-4 flex flex-col gap-4 flex-grow">
                <div className="flex flex-col gap-1">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-bold leading-tight line-clamp-2 text-white">{course.name}</h3>
                    <button 
                      onClick={() => onEditStudent(course.id)}
                      className="text-slate-500 hover:text-primary transition-colors"
                    >
                      <span className="material-symbols-outlined text-[18px]">edit</span>
                    </button>
                  </div>
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{course.section}</p>
                </div>
                
                <div className="flex flex-col gap-2 mt-auto">
                  <div className="flex items-center gap-2 text-slate-400">
                    <span className="material-symbols-outlined text-[16px]">group</span>
                    <span className="text-[11px]">{course.studentsCount} Alumnos</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-400">
                    <span className="material-symbols-outlined text-[16px]">calendar_today</span>
                    <span className="text-[10px] font-medium">{course.schedule}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      <div className="fixed bottom-24 right-6 z-50">
        <button className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-2xl shadow-primary/30 active:scale-95 transition-transform">
          <span className="material-symbols-outlined text-[32px]">add</span>
        </button>
      </div>
    </div>
  );
};

export default CoursesView;
