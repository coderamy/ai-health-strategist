import { IsString, IsNumber, IsArray, IsOptional, Min, Max } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class AnalyzeHealthDto {
  @ApiProperty({ example: 30, description: 'Age in years' })
  @IsNumber()
  @Min(1)
  @Max(120)
  age: number;

  @ApiProperty({ example: 'male', description: 'Gender' })
  @IsString()
  gender: string;

  @ApiProperty({ example: 70, description: 'Weight in kg' })
  @IsNumber()
  @Min(20)
  @Max(300)
  weight: number;

  @ApiProperty({ example: 170, description: 'Height in cm' })
  @IsNumber()
  @Min(50)
  @Max(250)
  height: number;

  @ApiProperty({ example: 'moderate', description: 'Activity level' })
  @IsString()
  activityLevel: string;

  @ApiProperty({ example: 7, description: 'Sleep hours per night' })
  @IsNumber()
  @Min(0)
  @Max(24)
  sleepHours: number;

  @ApiProperty({ example: 'moderate', description: 'Stress level' })
  @IsString()
  stressLevel: string;

  @ApiProperty({ example: 'balanced', description: 'Dietary preferences' })
  @IsString()
  dietaryPreferences: string;

  @ApiProperty({ example: ['weight_loss', 'more_energy'], description: 'Health goals' })
  @IsArray()
  @IsString({ each: true })
  healthGoals: string[];

  @ApiPropertyOptional({ example: [], description: 'Existing medical conditions' })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  existingConditions?: string[];

  @ApiPropertyOptional({ example: [], description: 'Current medications' })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  currentMedications?: string[];

  @ApiPropertyOptional({ example: [], description: 'Allergies' })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  allergies?: string[];

  @ApiProperty({ example: 8, description: 'Water intake in glasses per day' })
  @IsNumber()
  @Min(0)
  @Max(20)
  waterIntake: number;

  @ApiProperty({ example: 3, description: 'Meals per day' })
  @IsNumber()
  @Min(1)
  @Max(10)
  mealsPerDay: number;

  @ApiProperty({ example: 3, description: 'Exercise frequency per week' })
  @IsNumber()
  @Min(0)
  @Max(7)
  exerciseFrequency: number;

  @ApiProperty({ example: 8, description: 'Work hours per day' })
  @IsNumber()
  @Min(0)
  @Max(24)
  workHours: number;
}
