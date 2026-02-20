export default function Features() {
  const features = [
    {
      icon: '❤️',
      title: 'Health Risk Detection',
      description: 'Identify potential health risks based on your lifestyle data and get early warning indicators.'
    },
    {
      icon: '🥗',
      title: 'Nutrition Planning',
      description: 'Personalized meal plans and nutritional adjustments based on your goals and preferences.'
    },
    {
      icon: '💪',
      title: 'Fitness Scheduling',
      description: 'Customized weekly workout plans tailored to your fitness level and schedule.'
    },
    {
      icon: '😴',
      title: 'Sleep Optimization',
      description: 'Improve your sleep quality with science-backed recommendations and routines.'
    },
    {
      icon: '🧘',
      title: 'Stress Management',
      description: 'Detect stress patterns and get personalized relaxation techniques.'
    },
    {
      icon: '📊',
      title: 'Long-term Projections',
      description: 'Future health predictions and preventive health strategies for a better quality of life.'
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
              <a href="/features" className="text-health-600 font-medium">Features</a>
              <a href="/how-it-works" className="text-gray-600 hover:text-health-600 transition-colors">How It Works</a>
              <a href="/" className="text-gray-600 hover:text-health-600 transition-colors">Get Started</a>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Powerful Features for Your
            <span className="text-health-600"> Health Journey</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive AI-powered health analysis and personalized recommendations to help you live a healthier, happier life.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a
            href="/"
            className="inline-block px-8 py-4 bg-gradient-to-r from-health-500 to-health-600 text-white font-semibold rounded-lg hover:from-health-600 hover:to-health-700 transition-all"
          >
            Get Your Free Analysis
          </a>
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
