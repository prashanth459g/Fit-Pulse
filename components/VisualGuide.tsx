import React, { useState } from 'react';
import { generateExerciseImage } from '../services/geminiService';

interface VisualGuideProps {
  term: string;
  context?: 'warmup' | 'exercise' | 'stretch';
}

export const VisualGuide: React.FC<VisualGuideProps> = ({ term, context = 'exercise' }) => {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    setError(false);
    try {
      const url = await generateExerciseImage(term);
      if (url) setImageUrl(url);
      else setError(true);
    } catch (e) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  if (imageUrl) {
    return (
      <div className="mt-2 mb-3 rounded-lg overflow-hidden border border-gray-200 bg-white shadow-sm">
        <img src={imageUrl} alt={term} className="w-full h-auto object-cover max-h-64" />
        <div className="bg-gray-50 px-2 py-1 border-t border-gray-100">
             <p className="text-center text-[10px] uppercase tracking-wider text-gray-400 font-medium">AI Visual Guide</p>
        </div>
      </div>
    );
  }

  return (
    <div className="my-2">
      <button 
        onClick={(e) => { e.stopPropagation(); handleGenerate(); }}
        disabled={loading}
        className={`
          flex items-center gap-2 text-xs font-medium px-3 py-1.5 rounded-md transition-all
          ${loading ? 'bg-gray-100 text-gray-400' : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border border-indigo-200'}
        `}
      >
        {loading ? (
          <>
            <span className="animate-spin h-3 w-3 border-2 border-indigo-400 border-t-transparent rounded-full"></span>
            Drawing Visual...
          </>
        ) : error ? (
          <span className="text-red-500">Generation failed. Retry?</span>
        ) : (
          <>
             <span>📸</span>
             <span>Show Visual Guide</span>
          </>
        )}
      </button>
    </div>
  );
};
