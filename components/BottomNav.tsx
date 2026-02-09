
import React from 'react';
import { View } from '../types';

interface BottomNavProps {
  activeView: View;
  onNavigate: (view: View) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeView, onNavigate }) => {
  const navItems = [
    { label: 'Cursos', icon: 'grid_view', view: View.Courses },
    { label: 'Alumnos', icon: 'groups', view: View.Students },
    { label: 'Agenda', icon: 'calendar_month', view: View.Agenda },
    { label: 'Avisos', icon: 'notifications', view: View.Settings }, // Placeholder
    { label: 'Ajustes', icon: 'settings', view: View.Settings },
  ];

  return (
    <nav className="bg-background-dark/80 ios-blur border-t border-white/5 pb-8 pt-2 flex justify-around items-center px-4">
      {navItems.map((item) => (
        <button
          key={item.view}
          onClick={() => onNavigate(item.view)}
          className={`flex flex-col items-center gap-1 transition-colors ${
            activeView === item.view ? 'text-primary' : 'text-slate-500'
          }`}
        >
          <span className={`material-symbols-outlined text-[26px] ${activeView === item.view ? 'fill-1' : ''}`}>
            {item.icon}
          </span>
          <span className="text-[10px] font-medium">{item.label}</span>
        </button>
      ))}
    </nav>
  );
};

export default BottomNav;
