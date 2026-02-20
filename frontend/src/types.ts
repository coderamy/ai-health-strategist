export interface HealthData {
  age: number;
  gender: string;
  weight: number;
  height: number;
  activityLevel: string;
  sleepHours: number;
  stressLevel: string;
  dietaryPreferences: string;
  healthGoals: string[];
  existingConditions?: string[];
  currentMedications?: string[];
  allergies?: string[];
  waterIntake: number;
  mealsPerDay: number;
  exerciseFrequency: number;
  workHours: number;
}

export interface HealthAnalysis {
  healthRiskIndicators: {
    bmi: number;
    bmiCategory: string;
    sleepScore: number;
    stressScore: number;
    hydrationScore: number;
    activityScore: number;
    overallRiskLevel: string;
    risks: string[];
  };
  dailyOptimizationPlan: {
    wakeUpTime: string;
    breakfast: string;
    lunch: string;
    dinner: string;
    snacks: string[];
    waterSchedule: string[];
    exerciseSlots: string[];
    sleepTime: string;
  };
  weeklyFitnessPlan: {
    monday: string;
    tuesday: string;
    wednesday: string;
    thursday: string;
    friday: string;
    saturday: string;
    sunday: string;
  };
  nutritionalAdjustments: {
    dailyCalories: number;
    macros: {
      protein: number;
      carbs: number;
      fats: number;
    };
    recommendations: string[];
    foodsToInclude: string[];
    foodsToAvoid: string[];
  };
  longTermHealthProjection: {
    projectedHealthScore: number;
    timeline: string[];
    milestones: string[];
    preventionFocus: string[];
  };
}
