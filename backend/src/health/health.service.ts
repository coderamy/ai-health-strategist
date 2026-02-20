import { Injectable, Logger } from '@nestjs/common';
import { AiService, HealthData, HealthAnalysis } from '../ai/ai.service';
import { AnalyzeHealthDto } from './dto/health.dto';

@Injectable()
export class HealthService {
  private readonly logger = new Logger(HealthService.name);

  constructor(private aiService: AiService) {}

  async analyzeHealth(data: AnalyzeHealthDto): Promise<HealthAnalysis> {
    this.logger.log(`Analyzing health data for user...`);

    const healthData: HealthData = {
      age: data.age,
      gender: data.gender,
      weight: data.weight,
      height: data.height,
      activityLevel: data.activityLevel,
      sleepHours: data.sleepHours,
      stressLevel: data.stressLevel,
      dietaryPreferences: data.dietaryPreferences,
      healthGoals: data.healthGoals,
      existingConditions: data.existingConditions || [],
      currentMedications: data.currentMedications || [],
      allergies: data.allergies || [],
      waterIntake: data.waterIntake,
      mealsPerDay: data.mealsPerDay,
      exerciseFrequency: data.exerciseFrequency,
      workHours: data.workHours,
    };

    const analysis = await this.aiService.generateHealthAnalysis(healthData);
    
    this.logger.log(`Health analysis completed. Risk level: ${analysis.healthRiskIndicators.overallRiskLevel}`);
    
    return analysis;
  }

  getAiStatus(): { configured: boolean; provider: string } {
    return {
      configured: this.aiService.isAiConfigured(),
      provider: this.aiService.isAiConfigured() ? 'Gemini API' : 'Algorithmic Fallback',
    };
  }
}
