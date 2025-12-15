import React, { useState, useEffect } from 'react';
import { UserProfile, WorkoutSession, WorkoutLog } from '../types';
import { generatePersonalizedPlan } from '../services/geminiService';
import { storageService } from '../services/storageService';
import { ExerciseCard } from './ExerciseCard';
import { Button } from './Button';
import { VisualGuide } from './VisualGuide';

interface WorkoutViewProps {
  userProfile: UserProfile;
}

export const WorkoutView: React.FC<WorkoutViewProps> = ({ userProfile }) => {
  const [plan, setPlan] = useState<WorkoutSession[]>([]);
  const [loading, setLoading] = useState(false);
  const [currentSessionIndex, setCurrentSessionIndex] = useState(0);

  useEffect(() => {
    // Load state from DB (localStorage)
    const savedIndex = localStorage.getItem('fitpulse_session_index');
    if (savedIndex) setCurrentSessionIndex(parseInt(savedIndex, 10));

    const savedPlan = storageService.getPlan();
    if (savedPlan) {
      setPlan(savedPlan);
    }
  }, []);

  const handleGeneratePlan = async () => {
    setLoading(true);
    try {
      const sessions = await generatePersonalizedPlan(userProfile);
      setPlan(sessions);
      storageService.savePlan(sessions);
    } catch (e) {
      alert("Failed to generate plan. Please check API key.");
    } finally {
      setLoading(false);
    }
  };

  const completeSession = () => {
    const session = plan[currentSessionIndex];
    
    // Log the workout
    const log: WorkoutLog = {
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
      sessionTitle: session.title,
      durationMin: session.durationMin,
      completedAt: new Date().toISOString()
    };
    storageService.saveLog(log);

    // Advance cursor
    const nextIndex = (currentSessionIndex + 1) % plan.length;
    setCurrentSessionIndex(nextIndex);
    localStorage.setItem('fitpulse_session_index', nextIndex.toString());
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
    alert("Workout Saved! ✅ Added to your history.");
  };

  if (!plan.length && !loading) {
    return (
      <div className="p-6 flex flex-col items-center justify-center min-h-[60vh] text-center">
        <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mb-4 text-3xl">💪</div>
        <h2 className="text-xl font-bold text-gray-900 mb-2">Ready to Transform?</h2>
        <p className="text-gray-500 mb-6">Let's build your personalized Upper Body & Fat Loss routine based on your medical profile.</p>
        <Button onClick={handleGeneratePlan} size="lg">Generate My Plan</Button>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="p-6 flex flex-col items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mb-4"></div>
        <p className="text-gray-600 font-medium">Consulting AI Trainer...</p>
        <p className="text-xs text-gray-400 mt-2">Designing workout for {userProfile.profession} lifestyle</p>
      </div>
    );
  }

  const currentSession = plan[currentSessionIndex];

  return (
    <div className="pb-24">
      <header className="bg-indigo-600 text-white p-6 rounded-b-3xl shadow-lg mb-6 sticky top-0 z-10">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-indigo-200 text-sm font-medium uppercase tracking-wider mb-1">Current Session</p>
            <h1 className="text-2xl font-bold">{currentSession.title}</h1>
            <div className="flex gap-2 mt-2 text-xs font-medium">
              <span className="bg-indigo-500 px-2 py-1 rounded">{currentSession.durationMin} mins</span>
              <span className="bg-indigo-500 px-2 py-1 rounded capitalize">{currentSession.type}</span>
            </div>
          </div>
          <div className="text-right">
             <div className="text-indigo-200 text-xs">Session</div>
             <div className="text-xl font-bold">{currentSessionIndex + 1} <span className="text-sm font-normal text-indigo-300">/ {plan.length}</span></div>
          </div>
        </div>
      </header>

      <div className="px-4">
        {currentSession.type === 'rest' ? (
          <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-6 text-center">
            <div className="text-4xl mb-4">😌</div>
            <h3 className="text-lg font-bold text-emerald-800 mb-2">Rest & Recovery</h3>
            <p className="text-emerald-600 mb-4">Your muscles grow while you rest. Eat well and stay hydrated today.</p>
            <Button variant="secondary" onClick={completeSession} className="w-full">Mark Rest Day Complete</Button>
          </div>
        ) : (
          <>
            {/* Warm Up */}
            <div className="mb-6">
              <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wide mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-orange-400"></span> Warm Up (Manual)
              </h3>
              <div className="bg-orange-50 rounded-xl p-4 text-orange-800 text-sm space-y-4">
                {currentSession.warmup.map((step, idx) => (
                  <div key={idx} className="border-b border-orange-200/50 last:border-0 pb-3 last:pb-0">
                    <div className="flex gap-2 mb-1">
                      <span>•</span>
                      <span className="font-medium">{step}</span>
                    </div>
                    <div className="pl-4">
                        <VisualGuide term={step} context="warmup" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Exercises */}
            <div className="mb-6">
              <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wide mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-indigo-600"></span> The Workout
              </h3>
              {currentSession.exercises.map((ex, idx) => (
                <ExerciseCard key={idx} exercise={ex} index={idx} />
              ))}
            </div>

            {/* Cool Down */}
            <div className="mb-8">
              <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wide mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-400"></span> Cool Down (Manual)
              </h3>
              <div className="bg-blue-50 rounded-xl p-4 text-blue-800 text-sm space-y-4">
                {currentSession.cooldown.map((step, idx) => (
                  <div key={idx} className="border-b border-blue-200/50 last:border-0 pb-3 last:pb-0">
                    <div className="flex gap-2 mb-1">
                      <span>•</span>
                      <span className="font-medium">{step}</span>
                    </div>
                    <div className="pl-4">
                        <VisualGuide term={step} context="stretch" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Button onClick={completeSession} className="w-full py-4 text-lg shadow-xl" size="lg">
              Finish Workout & Save Log 🎉
            </Button>
            
            <p className="text-center text-xs text-gray-400 mt-4">
              Completing this will queue up the next session in your plan.
            </p>
          </>
        )}
      </div>
    </div>
  );
};
