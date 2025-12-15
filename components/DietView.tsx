import React, { useState, useEffect } from 'react';
import { UserProfile, DietPlan } from '../types';
import { generateDietAdvice } from '../services/geminiService';
import { Button } from './Button';

interface DietViewProps {
  userProfile: UserProfile;
}

export const DietView: React.FC<DietViewProps> = ({ userProfile }) => {
  const [diet, setDiet] = useState<DietPlan | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchDiet = async () => {
    setLoading(true);
    try {
      const plan = await generateDietAdvice(userProfile);
      setDiet(plan);
      localStorage.setItem('fitpulse_diet', JSON.stringify(plan));
    } catch (e) {
      alert("Error generating diet plan");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const saved = localStorage.getItem('fitpulse_diet');
    if (saved) setDiet(JSON.parse(saved));
    else fetchDiet();
  }, []);

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center min-h-[50vh]">
        <div className="text-center">
          <div className="animate-pulse text-4xl mb-2">🥬</div>
          <p className="text-gray-500">Calculating macros for {userProfile.weight}kg bodyweight...</p>
        </div>
      </div>
    );
  }

  if (!diet) return <div className="p-4"><Button onClick={fetchDiet}>Generate Diet Plan</Button></div>;

  return (
    <div className="pb-24">
      <div className="bg-emerald-600 p-6 rounded-b-3xl shadow-lg mb-6 text-white">
        <h1 className="text-2xl font-bold mb-1">Nutrition Plan</h1>
        <p className="text-emerald-100 text-sm mb-4">Targeting Belly Fat Loss & Muscle Gain</p>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-emerald-700/50 p-3 rounded-lg backdrop-blur-sm">
            <p className="text-emerald-200 text-xs uppercase font-bold">Daily Target</p>
            <p className="text-2xl font-bold">{diet.dailyCalories} <span className="text-sm font-normal">kcal</span></p>
          </div>
          <div className="bg-emerald-700/50 p-3 rounded-lg backdrop-blur-sm">
            <p className="text-emerald-200 text-xs uppercase font-bold">Protein Goal</p>
            <p className="text-2xl font-bold">{diet.proteinGram}g</p>
          </div>
        </div>
      </div>

      <div className="px-4 space-y-6">
        {/* Meals */}
        <div>
          <h2 className="text-lg font-bold text-gray-800 mb-3">Suggested Menu</h2>
          <div className="space-y-3">
            {[
              { label: 'Breakfast', icon: '🌅', content: diet.meals.breakfast },
              { label: 'Lunch', icon: '☀️', content: diet.meals.lunch },
              { label: 'Evening Snack', icon: '🍵', content: diet.meals.snack },
              { label: 'Dinner', icon: '🌙', content: diet.meals.dinner },
            ].map((meal) => (
              <div key={meal.label} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex gap-4">
                <div className="text-2xl bg-gray-50 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                  {meal.icon}
                </div>
                <div>
                  <h3 className="font-bold text-gray-700 text-sm">{meal.label}</h3>
                  <p className="text-gray-600 text-sm mt-1">{meal.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tips */}
        <div className="bg-yellow-50 p-5 rounded-xl border border-yellow-100">
          <h2 className="text-lg font-bold text-yellow-800 mb-3 flex items-center gap-2">
            <span>💡</span> Expert Tips for You
          </h2>
          <ul className="space-y-2">
            {diet.tips.map((tip, idx) => (
              <li key={idx} className="flex gap-2 text-sm text-yellow-900">
                <span className="text-yellow-500 font-bold">•</span>
                {tip}
              </li>
            ))}
          </ul>
        </div>
        
        <div className="text-center">
            <Button variant="outline" size="sm" onClick={fetchDiet}>Refresh Menu</Button>
        </div>
      </div>
    </div>
  );
};
