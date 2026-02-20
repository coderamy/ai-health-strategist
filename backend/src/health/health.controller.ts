import { Controller, Post, Body, Get, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { HealthService } from './health.service';
import { AnalyzeHealthDto } from './dto/health.dto';

@ApiTags('health')
@Controller('health')
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  @Post('analyze')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Analyze health data and get personalized recommendations' })
  @ApiResponse({ status: 200, description: 'Health analysis completed successfully' })
  @ApiResponse({ status: 400, description: 'Invalid input data' })
  async analyzeHealth(@Body() analyzeHealthDto: AnalyzeHealthDto) {
    return this.healthService.analyzeHealth(analyzeHealthDto);
  }

  @Get('status')
  @ApiOperation({ summary: 'Check AI service status' })
  @ApiResponse({ status: 200, description: 'AI service status' })
  async getAiStatus() {
    return this.healthService.getAiStatus();
  }
}
