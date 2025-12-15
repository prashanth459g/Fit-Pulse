import { GoogleGenAI, Type, Schema } from "@google/genai";
import { UserProfile, WorkoutSession, DietPlan } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

const WORKOUT_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    sessions: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          title: { type: Type.STRING },
          type: { type: Type.STRING, enum: ['gym', 'swim', 'rest', 'cardio'] },
          durationMin: { type: Type.INTEGER },
          warmup: { type: Type.ARRAY, items: { type: Type.STRING } },
          exercises: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                sets: { type: Type.STRING },
                reps: { type: Type.STRING },
                muscleTarget: { type: Type.STRING },
                instructions: { type: Type.STRING },
                restDuration: { type: Type.INTEGER },
              },
              required: ['name', 'sets', 'reps', 'muscleTarget', 'instructions', 'restDuration']
            }
          },
          cooldown: { type: Type.ARRAY, items: { type: Type.STRING } },
        },
        required: ['id', 'title', 'type', 'durationMin', 'warmup', 'exercises', 'cooldown']
      }
    }
  },
  required: ['sessions']
};

const DIET_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    dailyCalories: { type: Type.INTEGER },
    proteinGram: { type: Type.INTEGER },
    tips: { type: Type.ARRAY, items: { type: Type.STRING } },
    meals: {
      type: Type.OBJECT,
      properties: {
        breakfast: { type: Type.STRING },
        lunch: { type: Type.STRING },
        snack: { type: Type.STRING },
        dinner: { type: Type.STRING },
      },
      required: ['breakfast', 'lunch', 'snack', 'dinner']
    }
  },
  required: ['dailyCalories', 'proteinGram', 'tips', 'meals']
};

export const generatePersonalizedPlan = async (profile: UserProfile): Promise<WorkoutSession[]> => {
  if (!apiKey) throw new Error("API Key missing");

  const prompt = `
    Create a 1-week recurring workout cycle for:
    Profile: ${profile.age}yo Male, ${profile.height}cm, ${profile.weight}kg.
    Profession: ${profile.profession} (Busy).
    Goals: ${profile.goals.join(', ')}.
    Diet: ${profile.dietaryPreference}.
    
    CRITICAL CONSTRAINTS:
    1. NO CARDIO MACHINES allowed (No Treadmill, Cycle, Elliptical). The user does not have access to these.
    2. Warmup & Cooldown MUST be manual (e.g., jumping jacks, arm circles, spot jogging, dynamic stretching, yoga poses).
    3. Gym Days (3x/week): Focus on Upper Body Hypertrophy & Core.
    4. Swim Days (2x/week): Cardio/Active Recovery.
    5. Gym Tier: Tier 2 City (Standard iron equipment: dumbbells, barbells, lat pulldown, bench).
    6. Provide clear, step-by-step text instructions for every exercise in the 'instructions' field.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: WORKOUT_SCHEMA,
      }
    });

    const json = JSON.parse(response.text || '{}');
    return json.sessions || [];
  } catch (error) {
    console.error("Gemini Workout Error:", error);
    throw error;
  }
};

export const generateDietAdvice = async (profile: UserProfile): Promise<DietPlan> => {
  if (!apiKey) throw new Error("API Key missing");

  const prompt = `
    Create a daily nutrition framework for a South Indian (Kannadiga) male.
    Profile: ${profile.weight}kg trying to reach 74kg.
    Diet: Vegetarian + Eggs (2-3 times/week). Chicken (1-2 times/month).
    Focus: High protein for muscle building, caloric deficit for fat loss.
    Foods to include: Ragi, Rice, Dal, Curd, Eggs, local vegetables.
    Calculate target macros.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: DIET_SCHEMA,
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Gemini Diet Error:", error);
    throw error;
  }
};

export const searchExerciseTechnique = async (exerciseName: string) => {
  if (!apiKey) throw new Error("API Key missing");

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Find a reliable guide or video tutorial for the exercise: "${exerciseName}". Explain the form in 3 bullet points.`,
      config: {
        tools: [{ googleSearch: {} }]
      }
    });

    return {
      description: response.text,
      links: response.candidates?.[0]?.groundingMetadata?.groundingChunks?.map((chunk: any) => ({
        title: chunk.web?.title || 'Source',
        uri: chunk.web?.uri || '#'
      })).filter((l: any) => l.uri !== '#') || []
    };
  } catch (error) {
    console.error("Gemini Search Error:", error);
    return { description: "Could not fetch specific details at this moment.", links: [] };
  }
};

export const generateExerciseImage = async (exerciseName: string): Promise<string | null> => {
  if (!apiKey) throw new Error("API Key missing");

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          { text: `Create a clean, minimalist, flat-style technical illustration of a person performing the exercise: "${exerciseName}". 
                   The character should be wearing gym attire.
                   White background. 
                   Focus on showing the correct posture and form. 
                   Do not include text in the image.` }
        ]
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Image Gen Error:", error);
    return null;
  }
};
