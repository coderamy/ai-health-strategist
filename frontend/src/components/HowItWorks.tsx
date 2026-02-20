export default function HowItWorks() {
  const steps = [
    {
      step: 1,
      title: 'Enter Your Health Data',
      description: 'Fill in your lifestyle information including age, weight, activity level, sleep patterns, and health goals.'
    },
    {
      step: 2,
      title: 'AI Analysis',
      description: 'Our advanced AI analyzes your data to identify health risks and patterns using Gemini API.'
    },
    {
      step: 3,
      title: 'Receive Your Plan',
      description: 'Get comprehensive health recommendations including nutrition, fitness, and lifestyle adjustments.'
    },
    {
      step: 4,
      title: 'Track Progress',
      description: 'Use your personalized roadmap to improve your health and prevent future issues.'
    }
  ]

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
              <a href="/" className="text-2xl font-bold bg-gradient-to-r from-health-700 to-health-500 bg-clip-text text-transparent">
                AI Health Strategist
              </a>
            </div>
            <nav className="hidden md:flex space-x-6">
              <a href="/features" className="text-gray-600 hover:text-health-600 transition-colors">Features</a>
              <a href="/how-it-works" className="text-health-600 font-medium">How It Works</a>
              <a href="/" className="text-gray-600 hover:text-health-600 transition-colors">Get Started</a>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            How It <span className="text-health-600">Works</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Get your personalized health strategy in just four simple steps
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="bg-white p-8 rounded-2xl shadow-lg h-full">
                <div className="w-12 h-12 bg-gradient-to-r from-health-500 to-health-600 text-white rounded-full flex items-center justify-center text-xl font-bold mb-4">
                  {step.step}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                  <svg className="w-8 h-8 text-health-300" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-16 bg-white rounded-2xl shadow-lg p-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Powered by Gemini AI</h3>
              <p className="text-gray-600 max-w-lg">
                Our AI uses Google Gemini API for advanced health analysis, providing you with accurate, science-backed recommendations.
              </p>
            </div>
            <div className="mt-6 md:mt-0">
              <a
                href="/"
                className="inline-block px-8 py-4 bg-gradient-to-r from-health-500 to-health-600 text-white font-semibold rounded-lg hover:from-health-600 hover:to-health-700 transition-all"
              >
                Start Your Journey
              </a>
            </div>
          </div>
        </div>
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
