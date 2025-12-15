import React, { useState } from 'react';
import { Button } from './Button';
import { User, UserProfile } from '../types';
import { storageService } from '../services/storageService';
import { INITIAL_PROFILE } from '../constants';

interface AuthViewProps {
  onLogin: (user: User) => void;
}

export const AuthView: React.FC<AuthViewProps> = ({ onLogin }) => {
  const [name, setName] = useState(INITIAL_PROFILE.name);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API delay
    setTimeout(() => {
      const user: User = {
        id: 'user_' + Date.now(),
        profile: { ...INITIAL_PROFILE, name: name }, // Use initial profile for demo, normally would fetch or create
        joinedAt: new Date().toISOString()
      };
      storageService.saveUser(user);
      onLogin(user);
      setIsLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-sm">
        <div className="text-center mb-10">
          <div className="w-20 h-20 bg-indigo-600 rounded-3xl mx-auto flex items-center justify-center mb-4 shadow-xl transform -rotate-3">
             <span className="text-4xl">⚡</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">FitPulse AI</h1>
          <p className="text-gray-500 mt-2">Your Personal Health Companion</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
              What should we call you?
            </label>
            <input
              type="text"
              id="name"
              required
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
              placeholder="Dr. Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="bg-blue-50 p-4 rounded-lg text-sm text-blue-800 border border-blue-100">
             <p className="font-bold mb-1">Demo Profile Loaded:</p>
             <p>31yo Male, 179cm/84kg</p>
             <p>Goal: Weight Loss & Upper Body Strength</p>
          </div>

          <Button type="submit" size="lg" className="w-full py-4 shadow-lg" isLoading={isLoading}>
            Start My Journey
          </Button>
        </form>
      </div>
    </div>
  );
};
