import type { HealthAnalysis } from '../types'

interface Props {
  data: HealthAnalysis
  onReset: () => void
}

export default function HealthDashboard({ data, onReset }: Props) {
  const { healthRiskIndicators, dailyOptimizationPlan, weeklyFitnessPlan, nutritionalAdjustments, longTermHealthProjection } = data

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600 bg-green-100'
    if (score >= 60) return 'text-yellow-600 bg-yellow-100'
    if (score >= 40) return 'text-orange-600 bg-orange-100'
    return 'text-red-600 bg-red-100'
  }

  const getRiskColor = (level: string) => {
    switch (level.toLowerCase()) {
      case 'low': return 'bg-green-100 text-green-800'
      case 'moderate': return 'bg-yellow-100 text-yellow-800'
      case 'high': return 'bg-orange-100 text-orange-800'
      case 'very high': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-gray-900">Your Health Analysis</h2>
        <button
          onClick={onReset}
          className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
        >
          Start Over
        </button>
      </div>

      {/* Health Risk Indicators */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
          <svg className="w-6 h-6 mr-2 text-health-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          Health Risk Indicators
        </h3>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-500">BMI</p>
            <p className="text-2xl font-bold text-gray-900">{healthRiskIndicators.bmi}</p>
            <p className="text-sm text-gray-600">{healthRiskIndicators.bmiCategory}</p>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-500">Sleep Score</p>
            <p className={`text-2xl font-bold ${getScoreColor(healthRiskIndicators.sleepScore)}`}>
              {healthRiskIndicators.sleepScore}/100
            </p>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-500">Stress Score</p>
            <p className={`text-2xl font-bold ${getScoreColor(healthRiskIndicators.stressScore)}`}>
              {healthRiskIndicators.stressScore}/100
            </p>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-500">Activity Score</p>
            <p className={`text-2xl font-bold ${getScoreColor(healthRiskIndicators.activityScore)}`}>
              {healthRiskIndicators.activityScore}/100
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg mb-4">
          <div>
            <p className="text-sm text-gray-500">Overall Risk Level</p>
            <p className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${getRiskColor(healthRiskIndicators.overallRiskLevel)}`}>
              {healthRiskIndicators.overallRiskLevel}
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500">Hydration Score</p>
            <p className={`text-2xl font-bold ${getScoreColor(healthRiskIndicators.hydrationScore)}`}>
              {healthRiskIndicators.hydrationScore}/100
            </p>
          </div>
        </div>

        {healthRiskIndicators.risks.length > 0 && (
          <div>
            <p className="text-sm font-medium text-gray-700 mb-2">Identified Risks:</p>
            <ul className="space-y-2">
              {healthRiskIndicators.risks.map((risk, index) => (
                <li key={index} className="flex items-start space-x-2 text-sm text-gray-600">
                  <svg className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <span>{risk}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Daily Optimization Plan */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
          <svg className="w-6 h-6 mr-2 text-health-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Daily Optimization Plan
        </h3>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-gray-800 mb-3">Schedule</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <span className="text-health-600 font-medium w-24">Wake up:</span>
                <span className="text-gray-600">{dailyOptimizationPlan.wakeUpTime}</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="text-health-600 font-medium w-24">Breakfast:</span>
                <span className="text-gray-600">{dailyOptimizationPlan.breakfast}</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="text-health-600 font-medium w-24">Lunch:</span>
                <span className="text-gray-600">{dailyOptimizationPlan.lunch}</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="text-health-600 font-medium w-24">Dinner:</span>
                <span className="text-gray-600">{dailyOptimizationPlan.dinner}</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="text-health-600 font-medium w-24">Bedtime:</span>
                <span className="text-gray-600">{dailyOptimizationPlan.sleepTime}</span>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-800 mb-3">Water Schedule</h4>
            <ul className="space-y-2">
              {dailyOptimizationPlan.waterSchedule.map((schedule, index) => (
                <li key={index} className="flex items-center space-x-2 text-sm text-gray-600">
                  <svg className="w-4 h-4 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd" />
                  </svg>
                  <span>{schedule}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        {dailyOptimizationPlan.exerciseSlots.length > 0 && (
          <div className="mt-4 p-4 bg-health-50 rounded-lg">
            <h4 className="font-semibold text-health-800 mb-2">Exercise Recommendations</h4>
            <ul className="space-y-1">
              {dailyOptimizationPlan.exerciseSlots.map((slot, index) => (
                <li key={index} className="text-sm text-health-700">{slot}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Weekly Fitness Plan */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
          <svg className="w-6 h-6 mr-2 text-health-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
          </svg>
          Weekly Fitness Plan
        </h3>
        
        <div className="grid md:grid-cols-7 gap-4">
          {Object.entries(weeklyFitnessPlan).map(([day, plan]) => (
            <div key={day} className="p-4 bg-gray-50 rounded-lg">
              <p className="font-semibold text-gray-800 capitalize mb-2">{day}</p>
              <p className="text-sm text-gray-600">{plan}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Nutritional Adjustments */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
          <svg className="w-6 h-6 mr-2 text-health-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
          Nutritional Adjustments
        </h3>
        
        <div className="grid md:grid-cols-3 gap-6 mb-6">
          <div className="p-4 bg-blue-50 rounded-lg text-center">
            <p className="text-sm text-gray-500">Daily Calories</p>
            <p className="text-3xl font-bold text-blue-600">{nutritionalAdjustments.dailyCalories}</p>
            <p className="text-sm text-gray-600">kcal/day</p>
          </div>
          <div className="p-4 bg-green-50 rounded-lg text-center">
            <p className="text-sm text-gray-500">Protein</p>
            <p className="text-3xl font-bold text-green-600">{nutritionalAdjustments.macros.protein}g</p>
            <p className="text-sm text-gray-600">daily</p>
          </div>
          <div className="p-4 bg-yellow-50 rounded-lg text-center">
            <p className="text-sm text-gray-500">Carbs & Fats</p>
            <p className="text-3xl font-bold text-yellow-600">{nutritionalAdjustments.macros.carbs}g / {nutritionalAdjustments.macros.fats}g</p>
            <p className="text-sm text-gray-600">daily</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-gray-800 mb-3">Foods to Include</h4>
            <ul className="space-y-2">
              {nutritionalAdjustments.foodsToInclude.map((food, index) => (
                <li key={index} className="flex items-center space-x-2 text-sm text-gray-600">
                  <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>{food}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-800 mb-3">Foods to Avoid</h4>
            <ul className="space-y-2">
              {nutritionalAdjustments.foodsToAvoid.map((food, index) => (
                <li key={index} className="flex items-center space-x-2 text-sm text-gray-600">
                  <svg className="w-4 h-4 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                  <span>{food}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {nutritionalAdjustments.recommendations.length > 0 && (
          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <h4 className="font-semibold text-gray-800 mb-2">Recommendations</h4>
            <ul className="space-y-1">
              {nutritionalAdjustments.recommendations.map((rec, index) => (
                <li key={index} className="text-sm text-gray-600">• {rec}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Long-Term Health Projection */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
          <svg className="w-6 h-6 mr-2 text-health-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          Long-Term Health Projection
        </h3>
        
        <div className="p-6 bg-gradient-to-r from-health-50 to-primary-50 rounded-lg mb-6">
          <p className="text-sm text-gray-500 mb-1">Projected Health Score</p>
          <p className="text-4xl font-bold text-health-600">{longTermHealthProjection.projectedHealthScore}/100</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-gray-800 mb-3">Timeline</h4>
            <ul className="space-y-3">
              {longTermHealthProjection.timeline.map((item, index) => (
                <li key={index} className="flex items-start space-x-3 text-sm">
                  <span className="w-6 h-6 bg-health-100 text-health-600 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold">
                    {index + 1}
                  </span>
                  <span className="text-gray-600">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-800 mb-3">Prevention Focus</h4>
            <ul className="space-y-2">
              {longTermHealthProjection.preventionFocus.map((item, index) => (
                <li key={index} className="flex items-center space-x-2 text-sm text-gray-600">
                  <svg className="w-4 h-4 text-health-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {longTermHealthProjection.milestones.length > 0 && (
          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <h4 className="font-semibold text-gray-800 mb-2">Milestones</h4>
            <ul className="space-y-1">
              {longTermHealthProjection.milestones.map((milestone, index) => (
                <li key={index} className="text-sm text-gray-600">🎯 {milestone}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}
