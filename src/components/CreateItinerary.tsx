import { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Sparkles, FileText, BookTemplate, ArrowRight, MapPin, Calendar, Users, Loader2 } from 'lucide-react';
import { apiCall } from '../utils/supabase/client';
import { useNavigate } from 'react-router-dom';

export function CreateItinerary() {
  const navigate = useNavigate();
  const [selectedMethod, setSelectedMethod] = useState<'ai' | 'template' | 'manual' | null>(null);
  const [aiPrompt, setAiPrompt] = useState('');
  const [useGoogleSuggestions, setUseGoogleSuggestions] = useState(true);
  const [useSupplierDatabase, setUseSupplierDatabase] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [quotaInfo, setQuotaInfo] = useState<any>(null);

  // Form fields
  const [destination, setDestination] = useState('Sri Lanka');
  const [duration, setDuration] = useState('');
  const [travelers, setTravelers] = useState('');

  // Check quota when AI wizard is selected
  const checkQuota = async () => {
    try {
      const data = await apiCall('/subscription/quota');
      setQuotaInfo(data);
      
      if (!data.canGenerate) {
        setError(`You've reached your ${data.subscription} plan limit (${data.aiQuotaUsed}/${data.aiQuotaLimit} itineraries used). Please upgrade to generate more.`);
        return false;
      }
      
      return true;
    } catch (err: any) {
      console.error('Error checking quota:', err);
      setError('Failed to check quota. Please try again.');
      return false;
    }
  };

  const handleAiMethodSelect = async () => {
    const canProceed = await checkQuota();
    if (canProceed) {
      setSelectedMethod('ai');
    }
  };

  const generateItinerary = async () => {
    if (!destination || !duration || !aiPrompt) {
      setError('Please fill in destination, duration, and trip description');
      return;
    }

    setIsGenerating(true);
    setError(null);

    try {
      // Double-check quota before generating
      const canGenerate = await checkQuota();
      if (!canGenerate) {
        setIsGenerating(false);
        return;
      }

      // Construct the prompt for Gemini
      const systemPrompt = `You are an expert travel agent creating detailed day-by-day itineraries. Generate a complete travel itinerary based on the user's requirements.

Return ONLY a valid JSON object (no markdown, no explanations) with this exact structure:
{
  "title": "Trip Title",
  "days": [
    {
      "day": 1,
      "date": "Dec 15",
      "title": "Day title"
    }
  ],
  "activities": [
    {
      "id": 1,
      "dayId": 1,
      "time": "10:00 AM",
      "type": "accommodation|transport|activity|meal|free",
      "title": "Activity name",
      "description": "Detailed description",
      "cost": 100,
      "status": "confirmed|pending"
    }
  ]
}

Rules:
- Create ${duration} worth of days
- Include realistic activities with specific times
- Types must be: accommodation, transport, activity, meal, or free
- Include varied costs based on luxury level
- Add check-in/check-out for hotels
- Include airport transfers
- Add breakfast, lunch, dinner options
- Status should be "pending" for most items
- Be specific about locations and venues`;

      const userPrompt = `DESTINATION: ${destination}
DURATION: ${duration}
TRAVELERS: ${travelers || 'Not specified'}

TRIP DESCRIPTION:
${aiPrompt}

PREFERENCES:
${useGoogleSuggestions ? '- Use real hotel names and popular attractions' : ''}
${useSupplierDatabase ? '- Prefer verified travel suppliers' : ''}

Generate a complete itinerary following the JSON structure exactly.`;

      // Call Gemini API
      const GEMINI_API_KEY = 'AIzaSyDiBiKFzeit1UCjvCO4R1kp3z0HXwtHn_s';
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: `${systemPrompt}\n\n${userPrompt}`
                  }
                ]
              }
            ],
            generationConfig: {
              temperature: 0.7,
              maxOutputTokens: 16384,
            }
          })
        }
      );

      if (!response.ok) {
        throw new Error(`Gemini API error: ${response.status}`);
      }

      const data = await response.json();
      console.log('Gemini API Response:', data);
      console.log('Candidates array:', data.candidates);
      console.log('First candidate:', data.candidates?.[0]);
      console.log('Candidate content:', data.candidates?.[0]?.content);

      // Check if response has the expected structure
      if (!data.candidates || data.candidates.length === 0) {
        console.error('Invalid API response:', data);
        throw new Error('Invalid response from Gemini API. Please check console for details.');
      }

      const generatedText = data.candidates[0]?.content?.parts[0]?.text;

      if (!generatedText) {
        console.error('No text in response:', data);
        throw new Error('No response from Gemini');
      }

      console.log('Generated text length:', generatedText.length);
      console.log('Finish reason:', data.candidates[0]?.finishReason);

      // Check if response was cut off
      if (data.candidates[0]?.finishReason === 'MAX_TOKENS') {
        throw new Error('Response was too long and got cut off. Try reducing the trip duration or simplifying the description.');
      }

      // Clean up the response
      let jsonText = generatedText.trim();
      
      // Remove markdown code blocks if present
      if (jsonText.startsWith('```json')) {
        jsonText = jsonText.replace(/```json\n?/g, '').replace(/\n?```$/g, '');
      } else if (jsonText.startsWith('```')) {
        jsonText = jsonText.replace(/```\n?/g, '');
      }

      console.log('Cleaned JSON text (first 500 chars):', jsonText.substring(0, 500));
      console.log('Cleaned JSON text (last 500 chars):', jsonText.substring(Math.max(0, jsonText.length - 500)));

      const itineraryData = JSON.parse(jsonText);

      // Store generated data globally so ItineraryBuilder can access it
      (window as any).generatedItinerary = itineraryData;

      // Navigate to itinerary builder
      navigate('/dashboard/itinerary-builder');

    } catch (err: any) {
      console.error('Error generating itinerary:', err);
      setError(err.message || 'Failed to generate itinerary. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const templates = [
    { id: 1, name: 'Sri Lanka 7-Day Highlights', days: 7, image: '🇱🇰' },
    { id: 2, name: 'Maldives Luxury Escape', days: 5, image: '🏝️' },
    { id: 3, name: 'Dubai Stopover', days: 3, image: '🏙️' },
    { id: 4, name: 'Thailand Adventure', days: 10, image: '🇹🇭' },
  ];

  return (
    <div className="flex h-full bg-gray-50">
      <div className="flex-1 overflow-auto">
        {/* Header */}
        <div className="bg-white border-b px-8 py-6">
          <h1 className="text-gray-900">Create New Itinerary</h1>
          <p className="text-gray-600">Choose how you want to build your travel itinerary</p>
        </div>

        {/* Main Content */}
        <div className="p-8 max-w-6xl">
          {!selectedMethod && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* AI Wizard */}
              <button
                onClick={handleAiMethodSelect}
                className="bg-white rounded-xl border-2 border-gray-200 p-8 hover:border-teal-600 hover:shadow-lg transition-all text-left group"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-teal-600 to-teal-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Sparkles className="w-7 h-7 text-white" />
                </div>
                <h2 className="text-gray-900 mb-2">AI Wizard</h2>
                <p className="text-gray-600 mb-4">
                  Describe your trip in plain text and let AI generate a complete itinerary with hotels, activities, and transport.
                </p>
                <div className="flex items-center gap-2 text-teal-600">
                  <span>Get Started</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <span className="inline-flex items-center gap-1 text-teal-600">
                    <Sparkles className="w-4 h-4" />
                    <span>Uses 1 AI credit</span>
                  </span>
                </div>
              </button>

              {/* Templates */}
              <button
                onClick={() => setSelectedMethod('template')}
                className="bg-white rounded-xl border-2 border-gray-200 p-8 hover:border-teal-600 hover:shadow-lg transition-all text-left group"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-purple-600 to-purple-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <BookTemplate className="w-7 h-7 text-white" />
                </div>
                <h2 className="text-gray-900 mb-2">Start from Template</h2>
                <p className="text-gray-600 mb-4">
                  Choose from pre-made destination templates or your saved templates and customize them.
                </p>
                <div className="flex items-center gap-2 text-teal-600">
                  <span>Browse Templates</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <span className="text-gray-600">Free • No AI credits</span>
                </div>
              </button>

              {/* Manual Builder */}
              <button
                onClick={() => setSelectedMethod('manual')}
                className="bg-white rounded-xl border-2 border-gray-200 p-8 hover:border-teal-600 hover:shadow-lg transition-all text-left group"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-blue-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <FileText className="w-7 h-7 text-white" />
                </div>
                <h2 className="text-gray-900 mb-2">Manual Builder</h2>
                <p className="text-gray-600 mb-4">
                  Build your itinerary from scratch with full control over every detail and activity.
                </p>
                <div className="flex items-center gap-2 text-teal-600">
                  <span>Start Building</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <span className="text-gray-600">Free • No AI credits</span>
                </div>
              </button>
            </div>
          )}

          {/* AI Wizard Form */}
          {selectedMethod === 'ai' && (
            <div className="bg-white rounded-xl border border-gray-200 p-8">
              <button
                onClick={() => setSelectedMethod(null)}
                className="text-gray-600 hover:text-gray-900 mb-6"
              >
                ← Back to options
              </button>

              <div className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-teal-600 to-teal-500 rounded-xl flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-gray-900">AI-Powered Itinerary Generator</h2>
                    <p className="text-gray-600">Describe your trip and let AI do the rest</p>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                {/* Basic Info */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-gray-700 mb-2">Destination</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        placeholder="e.g., Maldives"
                        value={destination}
                        onChange={(e) => setDestination(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2">Duration</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        placeholder="e.g., 7 days"
                        value={duration}
                        onChange={(e) => setDuration(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2">Travelers</label>
                    <div className="relative">
                      <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        placeholder="e.g., 2 adults"
                        value={travelers}
                        onChange={(e) => setTravelers(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                      />
                    </div>
                  </div>
                </div>

                {/* AI Prompt */}
                <div>
                  <label className="block text-gray-700 mb-2">Describe Your Trip</label>
                  <textarea
                    value={aiPrompt}
                    onChange={(e) => setAiPrompt(e.target.value)}
                    placeholder="Example: A cultural and adventure tour of Sri Lanka for 10 days. We want to visit ancient temples in Kandy, go on a safari in Yala National Park, relax on beaches in Mirissa, and explore tea plantations in Nuwara Eliya. Budget around $4000 for 2 adults."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600 min-h-32 resize-none"
                  />
                  <p className="text-gray-500 mt-2">
                    Be as detailed as possible about preferences, budget, interests, and special requirements.
                  </p>
                </div>

                {/* Options */}
                <div className="space-y-3">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={useGoogleSuggestions}
                      onChange={(e) => setUseGoogleSuggestions(e.target.checked)}
                      className="mt-1 w-5 h-5 text-teal-600 rounded focus:ring-2 focus:ring-teal-600"
                    />
                    <div>
                      <p className="text-gray-900">Use Google Hotel Suggestions</p>
                      <p className="text-gray-600">Get real hotel recommendations from Google with ratings and prices</p>
                    </div>
                  </label>
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={useSupplierDatabase}
                      onChange={(e) => setUseSupplierDatabase(e.target.checked)}
                      className="mt-1 w-5 h-5 text-teal-600 rounded focus:ring-2 focus:ring-teal-600"
                    />
                    <div>
                      <p className="text-gray-900">Use My Supplier Database</p>
                      <p className="text-gray-600">Prioritize accommodations and services from your saved suppliers</p>
                    </div>
                  </label>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-4 pt-6 border-t border-gray-200">
                  <button
                    onClick={generateItinerary}
                    className="bg-teal-600 text-white px-8 py-3 rounded-lg hover:bg-teal-700 flex items-center gap-2"
                  >
                    {isGenerating ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
                    Generate Itinerary
                  </button>
                  <button
                    onClick={() => setSelectedMethod(null)}
                    className="text-gray-600 hover:text-gray-900"
                  >
                    Cancel
                  </button>
                  <div className="ml-auto text-gray-600">
                    This will use 1 AI credit
                  </div>
                </div>

                {/* Error Message */}
                {error && (
                  <div className="mt-4 text-red-500">
                    {error}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Template Gallery */}
          {selectedMethod === 'template' && (
            <div>
              <button
                onClick={() => setSelectedMethod(null)}
                className="text-gray-600 hover:text-gray-900 mb-6"
              >
                ← Back to options
              </button>

              <div className="mb-6">
                <h2 className="text-gray-900 mb-2">Choose a Template</h2>
                <p className="text-gray-600">Select a pre-made template to customize</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {templates.map((template) => (
                  <button
                    key={template.id}
                    onClick={() => navigate('/dashboard/itinerary-builder')}
                    className="bg-white rounded-xl border-2 border-gray-200 p-6 hover:border-teal-600 hover:shadow-lg transition-all text-left"
                  >
                    <div className="flex items-start gap-4">
                      <div className="text-4xl">{template.image}</div>
                      <div className="flex-1">
                        <h3 className="text-gray-900 mb-1">{template.name}</h3>
                        <p className="text-gray-600">{template.days} days itinerary</p>
                      </div>
                      <ArrowRight className="w-5 h-5 text-gray-400" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Manual Builder */}
          {selectedMethod === 'manual' && (
            <div className="bg-white rounded-xl border border-gray-200 p-8">
              <button
                onClick={() => setSelectedMethod(null)}
                className="text-gray-600 hover:text-gray-900 mb-6"
              >
                ← Back to options
              </button>

              <div className="mb-8">
                <h2 className="text-gray-900 mb-2">Create Blank Itinerary</h2>
                <p className="text-gray-600">Enter basic information to get started</p>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-gray-700 mb-2">Itinerary Title</label>
                  <input
                    type="text"
                    placeholder="e.g., Maldives Honeymoon Package"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 mb-2">Start Date</label>
                    <input
                      type="date"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2">End Date</label>
                    <input
                      type="date"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Select Client (Optional)</label>
                  <select className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600">
                    <option>-- Choose a client --</option>
                    <option>Sarah Johnson</option>
                    <option>Michael Chen</option>
                    <option>Emma Williams</option>
                  </select>
                </div>

                <div className="flex items-center gap-4 pt-6 border-t border-gray-200">
                  <button
                    onClick={() => navigate('/dashboard/itinerary-builder')}
                    className="bg-teal-600 text-white px-8 py-3 rounded-lg hover:bg-teal-700"
                  >
                    Create Itinerary
                  </button>
                  <button
                    onClick={() => setSelectedMethod(null)}
                    className="text-gray-600 hover:text-gray-900"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}