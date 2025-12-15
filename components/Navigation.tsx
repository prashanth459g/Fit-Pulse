import React from 'react';

interface NavigationProps {
  currentView: 'workout' | 'diet' | 'profile' | 'history';
  setView: (view: 'workout' | 'diet' | 'profile' | 'history') => void;
}

export const Navigation: React.FC<NavigationProps> = ({ currentView, setView }) => {
  const navItems = [
    { id: 'workout', label: 'Trainer', icon: '🏋️' },
    { id: 'diet', label: 'Dietician', icon: '🥗' },
    { id: 'history', label: 'History', icon: '📅' },
    { id: 'profile', label: 'Profile', icon: '👤' },
  ] as const;

  return (
    <nav className="bg-white border-t border-gray-200 fixed bottom-0 left-0 right-0 z-50 pb-safe">
      <div className="max-w-md mx-auto px-4">
        <div className="flex justify-around">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setView(item.id)}
              className={`flex flex-col items-center py-3 px-2 w-full transition-colors ${
                currentView === item.id 
                  ? 'text-indigo-600 border-t-2 border-indigo-600' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <span className="text-2xl mb-1">{item.icon}</span>
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};
