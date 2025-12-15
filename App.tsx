import React, { useState, useEffect } from 'react';
import { User } from './types';
import { storageService } from './services/storageService';
import { Navigation } from './components/Navigation';
import { WorkoutView } from './components/WorkoutView';
import { DietView } from './components/DietView';
import { ProfileView } from './components/ProfileView';
import { HistoryView } from './components/HistoryView';
import { AuthView } from './components/AuthView';

const App = () => {
  const [user, setUser] = useState<User | null>(null);
  const [view, setView] = useState<'workout' | 'diet' | 'profile' | 'history'>('workout');

  useEffect(() => {
    const savedUser = storageService.getUser();
    if (savedUser) setUser(savedUser);
  }, []);

  const handleLogout = () => {
    storageService.logout();
    setUser(null);
    setView('workout');
  };

  if (!user) {
    return <AuthView onLogin={setUser} />;
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <main className="max-w-md mx-auto bg-white min-h-screen shadow-2xl overflow-hidden relative">
        
        {view === 'workout' && <WorkoutView userProfile={user.profile} />}
        {view === 'diet' && <DietView userProfile={user.profile} />}
        {view === 'history' && <HistoryView />}
        {view === 'profile' && (
           <div className="relative">
             <button 
                onClick={handleLogout} 
                className="absolute top-6 right-6 text-sm text-red-600 font-medium hover:bg-red-50 px-3 py-1 rounded"
             >
                Sign Out
             </button>
             <ProfileView profile={user.profile} />
           </div>
        )}

        <Navigation currentView={view} setView={setView} />
      </main>
    </div>
  );
};

export default App;
