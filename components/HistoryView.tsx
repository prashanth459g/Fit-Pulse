import React, { useEffect, useState } from 'react';
import { storageService } from '../services/storageService';
import { WorkoutLog } from '../types';

export const HistoryView: React.FC = () => {
  const [logs, setLogs] = useState<WorkoutLog[]>([]);

  useEffect(() => {
    setLogs(storageService.getLogs());
  }, []);

  if (logs.length === 0) {
    return (
      <div className="p-8 text-center text-gray-500 mt-10">
        <div className="text-4xl mb-3">📅</div>
        <p>No workouts tracked yet.</p>
        <p className="text-sm mt-2">Complete a session to see it here!</p>
      </div>
    );
  }

  return (
    <div className="pb-24 px-4 pt-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Workout History</h1>
      <div className="space-y-4">
        {logs.map((log) => (
          <div key={log.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center">
             <div>
                <h3 className="font-bold text-gray-800">{log.sessionTitle}</h3>
                <p className="text-xs text-gray-500">{new Date(log.completedAt).toLocaleDateString()} • {new Date(log.completedAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
             </div>
             <div className="text-right">
                <span className="inline-block bg-green-100 text-green-700 text-xs px-2 py-1 rounded font-medium">
                  Done ✅
                </span>
                <p className="text-xs text-gray-400 mt-1">{log.durationMin} mins</p>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
};
