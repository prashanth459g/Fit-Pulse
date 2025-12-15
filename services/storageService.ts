import { User, WorkoutLog, UserProfile } from '../types';

const STORAGE_KEYS = {
  USER: 'fitpulse_user',
  LOGS: 'fitpulse_logs',
  PLAN: 'fitpulse_plan',
  DIET: 'fitpulse_diet',
  SESSION_INDEX: 'fitpulse_session_index'
};

export const storageService = {
  // User Management
  saveUser: (user: User) => {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  },

  getUser: (): User | null => {
    const data = localStorage.getItem(STORAGE_KEYS.USER);
    return data ? JSON.parse(data) : null;
  },

  logout: () => {
    localStorage.removeItem(STORAGE_KEYS.USER);
    localStorage.removeItem(STORAGE_KEYS.PLAN);
    localStorage.removeItem(STORAGE_KEYS.DIET);
    localStorage.removeItem(STORAGE_KEYS.SESSION_INDEX);
    // We keep logs intentionally so data isn't lost on simple logout/login on same device
  },

  // Workout Logs
  saveLog: (log: WorkoutLog) => {
    const logs = storageService.getLogs();
    logs.unshift(log); // Add to top
    localStorage.setItem(STORAGE_KEYS.LOGS, JSON.stringify(logs));
  },

  getLogs: (): WorkoutLog[] => {
    const data = localStorage.getItem(STORAGE_KEYS.LOGS);
    return data ? JSON.parse(data) : [];
  },

  // Plan Persistence
  savePlan: (plan: any) => localStorage.setItem(STORAGE_KEYS.PLAN, JSON.stringify(plan)),
  getPlan: () => {
    const data = localStorage.getItem(STORAGE_KEYS.PLAN);
    return data ? JSON.parse(data) : null;
  }
};
