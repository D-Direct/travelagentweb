import { Check, Sparkles, Database, FileText, Globe, TrendingUp, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function LandingPage() {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate('/auth/login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-50 to-white">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-teal-600 rounded-lg flex items-center justify-center">
              <Globe className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl text-gray-900 font-semibold">TravelCraft AI</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-gray-600 hover:text-gray-900">Features</a>
            <a href="#pricing" className="text-gray-600 hover:text-gray-900">Pricing</a>
            <a href="#about" className="text-gray-600 hover:text-gray-900">About</a>
            <button onClick={handleGetStarted} className="text-teal-600 hover:text-teal-700 font-medium">Login</button>
            <button 
              onClick={handleGetStarted}
              className="bg-teal-600 text-white px-6 py-2 rounded-lg hover:bg-teal-700 font-medium transition-colors"
            >
              Start Free Trial
            </button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="inline-flex items-center gap-2 bg-teal-100 text-teal-700 px-4 py-2 rounded-full mb-6">
          <Sparkles className="w-4 h-4" />
          <span className="font-medium">AI-Powered Itinerary Builder for Travel Agents</span>
        </div>
        <h1 className="text-5xl md:text-6xl text-gray-900 mb-6 max-w-4xl mx-auto font-bold tracking-tight">
          Create Stunning Travel Itineraries in Minutes, Not Hours
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Build professional, branded itineraries with AI assistance. Manage clients, suppliers, and quotations all in one place.
        </p>
        <div className="flex items-center justify-center gap-4 mb-4">
          <button 
            onClick={handleGetStarted}
            className="bg-teal-600 text-white px-8 py-4 rounded-lg hover:bg-teal-700 font-medium text-lg transition-colors"
          >
            Start Free Trial
          </button>
          <button className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-lg hover:border-gray-400 font-medium text-lg transition-colors">
            Watch Demo
          </button>
        </div>
        <div className="flex items-center justify-center gap-4">
          <p className="text-gray-500">No credit card required • 3 AI itineraries free</p>
          <span className="text-gray-400">|</span>
          <button 
            onClick={() => navigate('/wireframes')}
            className="text-teal-600 hover:text-teal-700 underline font-medium"
          >
            View Wireframes & App Structure
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-3xl text-center text-gray-900 mb-12 font-bold">Everything You Need to Run Your Travel Agency</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-4">
              <Sparkles className="w-6 h-6 text-teal-600" />
            </div>
            <h3 className="text-xl text-gray-900 mb-2 font-semibold">AI-Powered Creation</h3>
            <p className="text-gray-600">
              Generate complete itineraries from simple text descriptions. AI suggests hotels, activities, and transportation.
            </p>
          </div>
          <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-4">
              <Database className="w-6 h-6 text-teal-600" />
            </div>
            <h3 className="text-xl text-gray-900 mb-2 font-semibold">Supplier Database</h3>
            <p className="text-gray-600">
              Build your personal database of accommodations, transport operators, guides, and activities with pricing.
            </p>
          </div>
          <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-4">
              <FileText className="w-6 h-6 text-teal-600" />
            </div>
            <h3 className="text-xl text-gray-900 mb-2 font-semibold">Branded PDF Exports</h3>
            <p className="text-gray-600">
              Export beautiful, professional PDFs with your company branding, colors, and logo.
            </p>
          </div>
          <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-4">
              <TrendingUp className="w-6 h-6 text-teal-600" />
            </div>
            <h3 className="text-xl text-gray-900 mb-2 font-semibold">Quotations & Invoicing</h3>
            <p className="text-gray-600">
              Convert itineraries to quotations with pricing, margins, and online payment options.
            </p>
          </div>
          <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-4">
              <Users className="w-6 h-6 text-teal-600" />
            </div>
            <h3 className="text-xl text-gray-900 mb-2 font-semibold">Client CRM</h3>
            <p className="text-gray-600">
              Manage client information, travel preferences, and communication history in one place.
            </p>
          </div>
          <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-4">
              <Globe className="w-6 h-6 text-teal-600" />
            </div>
            <h3 className="text-xl text-gray-900 mb-2 font-semibold">Client Portal</h3>
            <p className="text-gray-600">
              Share beautiful, branded itineraries with clients via secure, mobile-friendly links.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl text-center text-gray-900 mb-4 font-bold">Choose Your Plan</h2>
          <p className="text-center text-gray-600 mb-12">Start free, upgrade as you grow</p>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Free Plan */}
            <div className="bg-white rounded-xl border-2 border-gray-200 p-8 hover:border-teal-200 transition-colors">
              <h3 className="text-xl text-gray-900 mb-2 font-semibold">Free</h3>
              <div className="mb-6">
                <span className="text-4xl text-gray-900 font-bold">$0</span>
                <span className="text-gray-600">/month</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600">3 AI itineraries/month</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600">Unlimited manual itineraries</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600">Basic PDF export</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600">Supplier database</span>
                </li>
              </ul>
              <button 
                onClick={handleGetStarted}
                className="w-full border-2 border-gray-300 text-gray-700 py-3 rounded-lg hover:border-gray-400 font-medium transition-colors"
              >
                Get Started
              </button>
            </div>

            {/* Pro Plan */}
            <div className="bg-white rounded-xl border-2 border-teal-600 p-8 relative shadow-lg">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-teal-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                Most Popular
              </div>
              <h3 className="text-xl text-gray-900 mb-2 font-semibold">Pro</h3>
              <div className="mb-6">
                <span className="text-4xl text-gray-900 font-bold">$39</span>
                <span className="text-gray-600">/agent/month</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600">50 AI itineraries/month</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600">Custom branding</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600">Quotations & online payments</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600">Client portal</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600">Advanced PDF themes</span>
                </li>
              </ul>
              <button 
                onClick={handleGetStarted}
                className="w-full bg-teal-600 text-white py-3 rounded-lg hover:bg-teal-700 font-medium transition-colors"
              >
                Start Free Trial
              </button>
            </div>

            {/* Agency Plan */}
            <div className="bg-white rounded-xl border-2 border-gray-200 p-8 hover:border-teal-200 transition-colors">
              <h3 className="text-xl text-gray-900 mb-2 font-semibold">Agency</h3>
              <div className="mb-6">
                <span className="text-4xl text-gray-900 font-bold">$99</span>
                <span className="text-gray-600">/month</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600">Unlimited AI itineraries</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600">Team management</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600">White-label client portal</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600">API access</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600">Priority support</span>
                </li>
              </ul>
              <button 
                onClick={handleGetStarted}
                className="w-full border-2 border-gray-300 text-gray-700 py-3 rounded-lg hover:border-gray-400 font-medium transition-colors"
              >
                Contact Sales
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-600">
          <p>© 2025 TravelCraft AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}