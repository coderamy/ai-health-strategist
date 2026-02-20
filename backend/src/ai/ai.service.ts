import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { GoogleGenerativeAI } from '@google/generative-ai';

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
  existingConditions: string[];
  currentMedications: string[];
  allergies: string[];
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

@Injectable()
export class AiService {
  private readonly logger = new Logger(AiService.name);
  private genAI: GoogleGenerativeAI | null = null;
  private isConfigured: boolean = false;

  constructor(private configService: ConfigService) {
    const apiKey = this.configService.get<string>('GEMINI_API_KEY');
    this.logger.log(`GEMINI_API_KEY present: ${!!apiKey}`);
    this.logger.log(`GEMINI_API_KEY value: ${apiKey ? (apiKey.substring(0, 5) + '...') : 'undefined'}`);
    
    if (apiKey && apiKey !== 'your-gemini-api-key-here' && apiKey.length > 10) {
      try {
        this.genAI = new GoogleGenerativeAI(apiKey);
        this.isConfigured = true;
        this.logger.log('Gemini AI API configured successfully');
      } catch (error) {
        this.logger.error('Failed to initialize Gemini AI:', error);
        this.isConfigured = false;
      }
    } else {
      this.logger.warn('Gemini API key not configured or invalid. Using algorithmic fallback.');
    }
  }

  isAiConfigured(): boolean {
    return this.isConfigured;
  }

  async generateHealthAnalysis(data: HealthData): Promise<HealthAnalysis> {
    if (!this.isConfigured || !this.genAI) {
      return this.getFallbackAnalysis(data);
    }

    try {
      // Use gemini-2.0-flash model which is the latest stable model
      const model = this.genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

      const prompt = `As an AI Health Strategist, analyze the following lifestyle data and provide comprehensive health recommendations:

Health Profile:
- Age: ${data.age}
- Gender: ${data.gender}
- Weight: ${data.weight} kg
- Height: ${data.height} cm
- Activity Level: ${data.activityLevel}
- Sleep Hours: ${data.sleepHours} hours/night
- Stress Level: ${data.stressLevel}
- Dietary Preferences: ${data.dietaryPreferences}
- Health Goals: ${data.healthGoals.join(', ')}
- Existing Medical Conditions: ${data.existingConditions.join(', ') || 'None'}
- Current Medications: ${data.currentMedications.join(', ') || 'None'}
- Allergies: ${data.allergies.join(', ') || 'None'}
- Water Intake: ${data.waterIntake} glasses/day
- Meals Per Day: ${data.mealsPerDay}
- Exercise Frequency: ${data.exerciseFrequency} times/week
- Work Hours: ${data.workHours} hours/day

Please provide a comprehensive health analysis in JSON format with these exact sections:
{
  "healthRiskIndicators": {
    "bmi": number,
    "bmiCategory": string,
    "sleepScore": number (0-100),
    "stressScore": number (0-100),
    "hydrationScore": number (0-100),
    "activityScore": number (0-100),
    "overallRiskLevel": string,
    "risks": string[] (list of identified health risks)
  },
  "dailyOptimizationPlan": {
    "wakeUpTime": string,
    "breakfast": string,
    "lunch": string,
    "dinner": string,
    "snacks": string[],
    "waterSchedule": string[],
    "exerciseSlots": string[],
    "sleepTime": string
  },
  "weeklyFitnessPlan": {
    "monday": string,
    "tuesday": string,
    "wednesday": string,
    "thursday": string,
    "friday": string,
    "saturday": string,
    "sunday": string
  },
  "nutritionalAdjustments": {
    "dailyCalories": number,
    "macros": {
      "protein": number (grams),
      "carbs": number (grams),
      "fats": number (grams)
    },
    "recommendations": string[],
    "foodsToInclude": string[],
    "foodsToAvoid": string[]
  },
  "longTermHealthProjection": {
    "projectedHealthScore": number (0-100),
    "timeline": string[] (future projections),
    "milestones": string[],
    "preventionFocus": string[]
  }
}

Think preventive, sustainable, and science-backed.`;

      this.logger.log('Sending request to Gemini AI...');
      const result = await model.generateContent(prompt);
      const response = result.response;
      const text = response.text();
      
      this.logger.log('Gemini AI Response received:');
      this.logger.log(text);

      // Extract JSON from response
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        this.logger.log('Parsed JSON from Gemini response:');
        this.logger.log(JSON.stringify(parsed, null, 2));
        return this.validateAndMergeWithFallback(parsed, data);
      }
    } catch (error) {
      this.logger.error('Error generating AI health analysis:', error);
    }

    return this.getFallbackAnalysis(data);
  }

  private validateAndMergeWithFallback(aiResult: any, data: HealthData): HealthAnalysis {
    const fallback = this.getFallbackAnalysis(data);
    
    return {
      healthRiskIndicators: aiResult.healthRiskIndicators || fallback.healthRiskIndicators,
      dailyOptimizationPlan: aiResult.dailyOptimizationPlan || fallback.dailyOptimizationPlan,
      weeklyFitnessPlan: aiResult.weeklyFitnessPlan || fallback.weeklyFitnessPlan,
      nutritionalAdjustments: aiResult.nutritionalAdjustments || fallback.nutritionalAdjustments,
      longTermHealthProjection: aiResult.longTermHealthProjection || fallback.longTermHealthProjection,
    };
  }

  private getFallbackAnalysis(data: HealthData): HealthAnalysis {
    // Calculate BMI
    const heightM = data.height / 100;
    const bmi = data.weight / (heightM * heightM);
    let bmiCategory: string;
    if (bmi < 18.5) bmiCategory = 'Underweight';
    else if (bmi < 25) bmiCategory = 'Normal';
    else if (bmi < 30) bmiCategory = 'Overweight';
    else bmiCategory = 'Obese';

    // Calculate scores
    const sleepScore = this.calculateSleepScore(data.sleepHours);
    const stressScore = this.calculateStressScore(data.stressLevel);
    const hydrationScore = this.calculateHydrationScore(data.waterIntake);
    const activityScore = this.calculateActivityScore(data.activityLevel, data.exerciseFrequency);

    // Determine risk level
    const avgScore = (sleepScore + stressScore + hydrationScore + activityScore) / 4;
    let overallRiskLevel: string;
    if (avgScore >= 80) overallRiskLevel = 'Low';
    else if (avgScore >= 60) overallRiskLevel = 'Moderate';
    else if (avgScore >= 40) overallRiskLevel = 'High';
    else overallRiskLevel = 'Very High';

    // Identify risks
    const risks: string[] = [];
    if (bmi >= 25) risks.push('Overweight/Obesity - increased cardiovascular risk');
    if (sleepScore < 60) risks.push('Inadequate sleep - affects cognitive function and immunity');
    if (stressScore < 50) risks.push('High stress - may lead to chronic health issues');
    if (hydrationScore < 60) risks.push('Dehydration - affects energy and organ function');
    if (activityScore < 50) risks.push('Low physical activity - increases chronic disease risk');

    // Calculate daily calories (Mifflin-St Jeor)
    let bmr: number;
    if (data.gender.toLowerCase() === 'male') {
      bmr = 10 * data.weight + 6.25 * data.height - 5 * data.age + 5;
    } else {
      bmr = 10 * data.weight + 6.25 * data.height - 5 * data.age - 161;
    }

    // Activity multiplier
    const activityMultipliers: { [key: string]: number } = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      active: 1.725,
      very_active: 1.9,
    };
    const tdee = Math.round(bmr * (activityMultipliers[data.activityLevel] || 1.2));

    // Adjust for goals
    let dailyCalories = tdee;
    if (data.healthGoals.includes('weight_loss')) dailyCalories = Math.round(tdee * 0.8);
    else if (data.healthGoals.includes('weight_gain')) dailyCalories = Math.round(tdee * 1.1);

    return {
      healthRiskIndicators: {
        bmi: Math.round(bmi * 10) / 10,
        bmiCategory,
        sleepScore,
        stressScore,
        hydrationScore,
        activityScore,
        overallRiskLevel,
        risks,
      },
      dailyOptimizationPlan: {
        wakeUpTime: '6:30 AM',
        breakfast: 'High-protein with complex carbs and fruits',
        lunch: 'Balanced meal with lean protein and vegetables',
        dinner: 'Light, easily digestible meal',
        snacks: ['Nuts', 'Greek yogurt', 'Fresh fruits'],
        waterSchedule: ['8:00 AM - 1 glass', '10:00 AM - 1 glass', '12:00 PM - 1 glass', '2:00 PM - 1 glass', '4:00 PM - 1 glass', '6:00 PM - 1 glass', '8:00 PM - 1 glass'],
        exerciseSlots: ['Morning: 20-30 min cardio', 'Evening: 30-45 min strength'],
        sleepTime: '10:30 PM',
      },
      weeklyFitnessPlan: {
        monday: 'Full body strength training - 45 mins',
        tuesday: 'Cardio - 30 mins jogging or cycling',
        wednesday: 'Rest day or light yoga',
        thursday: 'Upper body strength - 45 mins',
        friday: 'HIIT workout - 30 mins',
        saturday: 'Outdoor activities or sports',
        sunday: 'Stretching and recovery - 30 mins',
      },
      nutritionalAdjustments: {
        dailyCalories,
        macros: {
          protein: Math.round(data.weight * 1.6),
          carbs: Math.round(dailyCalories * 0.4 / 4),
          fats: Math.round(dailyCalories * 0.3 / 9),
        },
        recommendations: [
          'Increase protein intake for muscle maintenance',
          'Focus on whole grains over refined carbs',
          'Limit processed foods and added sugars',
          'Stay consistently hydrated throughout the day',
        ],
        foodsToInclude: [
          'Leafy green vegetables',
          'Lean proteins (chicken, fish, legumes)',
          'Whole grains (quinoa, brown rice)',
          'Healthy fats (avocado, nuts, olive oil)',
          'Fruits and vegetables',
        ],
        foodsToAvoid: [
          'Processed meats',
          'Sugary beverages',
          'Refined carbohydrates',
          'Excessive alcohol',
        ],
      },
      longTermHealthProjection: {
        projectedHealthScore: Math.round(avgScore),
        timeline: [
          'Month 1-3: Establish healthy routines',
          'Month 4-6: Noticeable energy improvements',
          'Month 7-12: Significant health marker improvements',
          'Year 1-2: Sustainable lifestyle transformation',
        ],
        milestones: [
          'Achieve consistent sleep schedule',
          'Reach target activity levels',
          'Maintain healthy BMI',
          'Reduce stress indicators',
        ],
        preventionFocus: [
          'Cardiovascular health monitoring',
          'Regular health screenings',
          'Mental health maintenance',
          'Preventive nutrition',
        ],
      },
    };
  }

  private calculateSleepScore(hours: number): number {
    if (hours >= 7 && hours <= 9) return 100;
    if (hours >= 6 && hours < 7) return 80;
    if (hours >= 5 && hours < 6) return 60;
    if (hours >= 4 && hours < 5) return 40;
    return 20;
  }

  private calculateStressScore(level: string): number {
    const scores: { [key: string]: number } = {
      low: 90,
      moderate: 70,
      high: 50,
      very_high: 30,
    };
    return scores[level.toLowerCase()] || 60;
  }

  private calculateHydrationScore(glasses: number): number {
    if (glasses >= 8) return 100;
    if (glasses >= 6) return 80;
    if (glasses >= 4) return 60;
    if (glasses >= 2) return 40;
    return 20;
  }

  private calculateActivityScore(level: string, frequency: number): number {
    const baseScores: { [key: string]: number } = {
      sedentary: 30,
      light: 50,
      moderate: 70,
      active: 85,
      very_active: 95,
    };
    const base = baseScores[level.toLowerCase()] || 50;
    const frequencyBonus = Math.min(frequency * 3, 20);
    return Math.min(base + frequencyBonus, 100);
  }
}
