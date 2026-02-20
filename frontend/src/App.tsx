import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import HealthInputForm from './components/HealthInputForm'
import HealthDashboard from './components/HealthDashboard'
import Features from './components/Features'
import HowItWorks from './components/HowItWorks'
import type { HealthData, HealthAnalysis } from './types'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/features" element={<Features />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
      </Routes>
    </BrowserRouter>
  )
}

function Home() {
  const [analysis, setAnalysis] = useState<HealthAnalysis | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const handleAnalyze = async (data: HealthData) => {
    setIsAnalyzing(true)
    try {
      const response = await fetch('http://localhost:3001/api/health/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      
      if (!response.ok) {
        throw new Error('Analysis failed');
      }
      
      const result = await response.json();
      setAnalysis(result);
    } catch (error) {
      console.error('Analysis error:', error);
    } finally {
      setIsAnalyzing(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-health-50 to-primary-50">
      <header className="bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <a href="/" className="w-10 h-10 bg-gradient-to-br from-health-500 to-health-700 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </a>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-health-700 to-health-500 bg-clip-text text-transparent">
                AI Health Strategist
              </h1>
            </div>
            <nav className="hidden md:flex space-x-6">
              <a href="/features" className="text-gray-600 hover:text-health-600 transition-colors">Features</a>
              <a href="/how-it-works" className="text-gray-600 hover:text-health-600 transition-colors">How It Works</a>
              <a href="http://localhost:3001/api" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-health-600 transition-colors">API Docs</a>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!analysis ? (
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="text-center lg:text-left">
                <h2 className="text-4xl font-bold text-gray-900 mb-4">
                  Your Personal Health<br />
                  <span className="text-health-600">AI Strategist</span>
                </h2>
                <p className="text-lg text-gray-600 mb-8">
                  Analyze your lifestyle, identify health risks, and get personalized 
                  recommendations for nutrition, fitness, sleep, and stress management.
                  Preventive health made simple with AI.
                </p>
              </div>
              <HealthInputForm onSubmit={handleAnalyze} isLoading={isAnalyzing} />
            </div>
            
            <div className="hidden lg:block">
              <div className="card h-full flex flex-col justify-center space-y-6">
                <div className="text-center">
                  <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-health-100 to-health-200 rounded-full flex items-center justify-center">
                    <svg className="w-12 h-12 text-health-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">What You'll Get</h3>
                </div>
                
                <ul className="space-y-4">
                  <li className="flex items-start space-x-3">
                    <svg className="w-6 h-6 text-success-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-600">Health Risk Indicators</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <svg className="w-6 h-6 text-success-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-600">Daily Optimization Plan</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <svg className="w-6 h-6 text-success-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-600">Weekly Fitness Plan</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <svg className="w-6 h-6 text-success-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-600">Nutritional Adjustments</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <svg className="w-6 h-6 text-success-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-600">Long-Term Health Projection</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        ) : (
          <HealthDashboard data={analysis} onReset={() => setAnalysis(null)} />
        )}
      </main>

      <footer className="bg-white border-t border-gray-100 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-500 text-sm">
            © 2024 AI Health Strategist. Powered by advanced AI algorithms for preventive health.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
