import { UserProfile } from './types';

export const INITIAL_PROFILE: UserProfile = {
  name: "Doctor",
  age: 31,
  height: 179,
  weight: 84,
  profession: "Gynecologist",
  dietaryPreference: "eggetarian",
  goals: ["Weight loss (Target 70-74kg)", "Upper Body Strength", "Belly Fat Loss"],
  equipment: "gym",
  experienceLevel: "beginner"
};

export const MOCK_WORKOUT_PLAN_PROMPT = `
  Generate a workout routine for a 31-year-old male, 179cm, 84kg. 
  Target: 74kg. 
  Context: Doctor, busy, strong legs from walking, beginner upper body.
  Schedule: 2-3 Gym days, 2 Swim days. 
  Focus: Upper body hypertrophy, belly fat loss.
  Diet: South Indian (Kannada), Eggs 3x/week, Chicken 1x/month.
`;
