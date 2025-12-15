import React, { useState } from 'react';
import { Exercise } from '../types';
import { searchExerciseTechnique } from '../services/geminiService';
import { VisualGuide } from './VisualGuide';

interface ExerciseCardProps {
  exercise: Exercise;
  index: number;
}

export const ExerciseCard: React.FC<ExerciseCardProps> = ({ exercise, index }) => {
  const [expanded, setExpanded] = useState(false);
  const [loadingHelp, setLoadingHelp] = useState(false);
  const [helpData, setHelpData] = useState<{description: string, links: any[]} | null>(null);

  const handleGetHelp = async () => {
    if (helpData) return;
    setLoadingHelp(true);
    try {
      const data = await searchExerciseTechnique(exercise.name);
      setHelpData(data);
    } finally {
      setLoadingHelp(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-3">
      <div 
        className="p-4 flex items-center justify-between cursor-pointer active:bg-gray-50"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-center gap-3">
          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-sm">
            {index + 1}
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{exercise.name}</h3>
            <p className="text-xs text-gray-500">{exercise.sets} Sets × {exercise.reps}</p>
          </div>
        </div>
        <div className="text-gray-400">
          {expanded ? '▲' : '▼'}
        </div>
      </div>

      {expanded && (
        <div className="px-4 pb-4 pt-0 bg-gray-50 border-t border-gray-100">
          
          <VisualGuide term={exercise.name} context="exercise" />

          <div className="mt-3 space-y-4 text-sm text-gray-700">
             
            {/* Primary Explanation Section - Restored and Enhanced */}
            <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
                <h4 className="font-bold text-gray-900 mb-1 flex items-center gap-2">
                    <span>📋</span> Instructions
                </h4>
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">{exercise.instructions}</p>
            </div>

            <div className="grid grid-cols-2 gap-2">
                <div className="bg-orange-50 p-2 rounded border border-orange-100">
                    <span className="block text-xs text-orange-400 font-bold uppercase">Target Muscle</span>
                    <span className="text-orange-800 font-medium">{exercise.muscleTarget}</span>
                </div>
                <div className="bg-indigo-50 p-2 rounded border border-indigo-100">
                    <span className="block text-xs text-indigo-400 font-bold uppercase">Rest Time</span>
                    <span className="text-indigo-800 font-medium">{exercise.restDuration} seconds</span>
                </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-dashed border-gray-200">
             {!helpData ? (
                <button 
                  onClick={(e) => { e.stopPropagation(); handleGetHelp(); }}
                  className="text-xs text-gray-400 hover:text-indigo-600 underline flex items-center gap-1"
                  disabled={loadingHelp}
                >
                  {loadingHelp ? 'Searching...' : 'Need even more details? Search Google'}
                </button>
             ) : null}

            {helpData && (
                <div className="mt-2 p-3 bg-white border border-gray-200 rounded text-sm animate-fade-in shadow-sm">
                <p className="whitespace-pre-line mb-3 text-gray-600">{helpData.description}</p>
                {helpData.links.length > 0 && (
                    <div>
                    <p className="font-medium text-xs text-gray-500 mb-1">REFERENCE LINKS:</p>
                    <ul className="space-y-1">
                        {helpData.links.map((link, i) => (
                        <li key={i}>
                            <a href={link.uri} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline flex items-center gap-1">
                            <span className="truncate max-w-[200px]">{link.title}</span>
                            <span className="text-xs">↗</span>
                            </a>
                        </li>
                        ))}
                    </ul>
                    </div>
                )}
                </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
