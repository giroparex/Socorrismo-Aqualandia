
import React, { useState, useCallback } from 'react';
import { View } from './types';
import SplashView from './views/SplashView';
import CoursesView from './views/CoursesView';
import EditStudentView from './views/EditStudentView';
import AgendaView from './views/AgendaView';
import BottomNav from './components/BottomNav';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.Splash);
  const [editingStudentId, setEditingStudentId] = useState<string | null>(null);

  const handleNavigate = useCallback((view: View) => {
    setCurrentView(view);
    setEditingStudentId(null);
  }, []);

  const handleEditStudent = useCallback((id: string) => {
    setEditingStudentId(id);
  }, []);

  const handleBackToCourses = useCallback(() => {
    setEditingStudentId(null);
    setCurrentView(View.Courses);
  }, []);

  const renderContent = () => {
    // Priority: If we are editing a student, show that view regardless of currentView (mocking child navigation)
    if (editingStudentId) {
      return <EditStudentView onBack={handleBackToCourses} studentId={editingStudentId} />;
    }

    switch (currentView) {
      case View.Splash:
        return <SplashView onEnter={() => setCurrentView(View.Courses)} />;
      case View.Courses:
        return <CoursesView onEditStudent={handleEditStudent} />;
      case View.Agenda:
        return <AgendaView />;
      case View.Students:
        // For demo, Students view leads to the same Edit view but maybe list first
        return <EditStudentView onBack={() => setCurrentView(View.Courses)} />;
      default:
        return <div className="flex items-center justify-center h-full">Próximamente</div>;
    }
  };

  return (
    <div className="relative flex flex-col h-screen max-w-md mx-auto overflow-hidden bg-background-dark">
      <main className="flex-1 overflow-hidden relative">
        {renderContent()}
      </main>

      {currentView !== View.Splash && !editingStudentId && (
        <BottomNav activeView={currentView} onNavigate={handleNavigate} />
      )}
    </div>
  );
};

export default App;
