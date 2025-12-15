export interface UserProfile {
  name: string;
  age: number;
  height: number; // cm
  weight: number; // kg
  profession: string;
  dietaryPreference: 'vegetarian' | 'eggetarian' | 'non-vegetarian';
  goals: string[];
  equipment: 'gym' | 'home';
  experienceLevel: 'beginner' | 'intermediate' | 'advanced';
}

export interface User {
  id: string;
  profile: UserProfile;
  joinedAt: string;
}

export interface Exercise {
  name: string;
  sets: string;
  reps: string;
  muscleTarget: string;
  instructions: string; // Renamed from formTips for better detail
  restDuration: number; // seconds
}

export interface WorkoutSession {
  id: string;
  title: string; 
  type: 'gym' | 'swim' | 'rest' | 'cardio';
  durationMin: number;
  warmup: string[];
  exercises: Exercise[];
  cooldown: string[];
}

export interface WorkoutLog {
  id: string;
  date: string; // ISO string
  sessionTitle: string;
  durationMin: number;
  completedAt: string;
}

export interface DietPlan {
  dailyCalories: number;
  proteinGram: number;
  tips: string[];
  meals: {
    breakfast: string;
    lunch: string;
    snack: string;
    dinner: string;
  };
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isVisual?: boolean; 
  links?: { title: string; uri: string }[];
}
