import { 
  TrendingUp, 
  FileText, 
  DollarSign, 
  Calendar, 
  Sparkles,
  Users,
  ArrowUp,
  ArrowDown
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function Dashboard() {
  const navigate = useNavigate();

  const upcomingTrips = [
    { client: 'Sarah Johnson', destination: 'Maldives', date: 'Dec 15, 2025', status: 'Confirmed' },
    { client: 'Michael Chen', destination: 'Sri Lanka', date: 'Dec 22, 2025', status: 'Pending' },
    { client: 'Emma Williams', destination: 'Dubai', date: 'Jan 5, 2026', status: 'Confirmed' },
    { client: 'David Brown', destination: 'Thailand', date: 'Jan 12, 2026', status: 'Draft' },
  ];

  return (
    <div className="flex h-full bg-gray-50">
      <div className="flex-1 overflow-auto">
        {/* Header */}
        <div className="bg-white border-b px-8 py-6">
          <h1 className="text-gray-900 text-2xl font-semibold">Dashboard</h1>
          <p className="text-gray-600 mt-1">Welcome back, John! Here's what's happening with your travel business.</p>
        </div>

        {/* Main Content */}
        <div className="p-8">
          {/* AI Quota Banner */}
          <div className="bg-gradient-to-r from-teal-600 to-teal-500 rounded-xl p-6 mb-8 text-white shadow-lg">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-5 h-5" />
                  <h2 className="text-white font-semibold text-lg">AI Quota This Month</h2>
                </div>
                <p className="text-teal-100">You have 32 AI itineraries remaining out of 50</p>
              </div>
              <button 
                onClick={() => navigate('create-itinerary')}
                className="bg-white text-teal-600 px-4 py-2 rounded-lg hover:bg-teal-50 font-medium transition-colors"
              >
                Create AI Itinerary
              </button>
            </div>
            <div className="w-full bg-teal-700 rounded-full h-3">
              <div className="bg-white rounded-full h-3 transition-all duration-500" style={{ width: '64%' }}></div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <FileText className="w-6 h-6 text-blue-600" />
                </div>
                <div className="flex items-center gap-1 text-green-600 bg-green-50 px-2 py-1 rounded-full text-sm font-medium">
                  <ArrowUp className="w-4 h-4" />
                  <span>12%</span>
                </div>
              </div>
              <p className="text-gray-600 mb-1 font-medium">Active Itineraries</p>
              <p className="text-3xl font-bold text-gray-900">24</p>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-green-600" />
                </div>
                <div className="flex items-center gap-1 text-green-600 bg-green-50 px-2 py-1 rounded-full text-sm font-medium">
                  <ArrowUp className="w-4 h-4" />
                  <span>8%</span>
                </div>
              </div>
              <p className="text-gray-600 mb-1 font-medium">Revenue (MTD)</p>
              <p className="text-3xl font-bold text-gray-900">$48,500</p>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-purple-600" />
                </div>
                <div className="flex items-center gap-1 text-green-600 bg-green-50 px-2 py-1 rounded-full text-sm font-medium">
                  <ArrowUp className="w-4 h-4" />
                  <span>5%</span>
                </div>
              </div>
              <p className="text-gray-600 mb-1 font-medium">Active Clients</p>
              <p className="text-3xl font-bold text-gray-900">86</p>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-orange-600" />
                </div>
                <div className="flex items-center gap-1 text-red-600 bg-red-50 px-2 py-1 rounded-full text-sm font-medium">
                  <ArrowDown className="w-4 h-4" />
                  <span>3%</span>
                </div>
              </div>
              <p className="text-gray-600 mb-1 font-medium">Conversion Rate</p>
              <p className="text-3xl font-bold text-gray-900">68%</p>
            </div>
          </div>

          {/* Main Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Upcoming Trips */}
            <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 shadow-sm">
              <div className="p-6 border-b border-gray-200 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-gray-600" />
                  <h2 className="text-gray-900 font-semibold">Upcoming Trips (Next 30 Days)</h2>
                </div>
                <button 
                  onClick={() => navigate('itineraries')}
                  className="text-teal-600 hover:text-teal-700 font-medium text-sm"
                >
                  View All
                </button>
              </div>
              <div className="divide-y divide-gray-200">
                {upcomingTrips.map((trip, index) => (
                  <div key={index} className="p-6 hover:bg-gray-50 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <p className="text-gray-900 mb-1 font-medium">{trip.client}</p>
                        <p className="text-gray-600 text-sm">{trip.destination}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-gray-600 mb-1 text-sm">{trip.date}</p>
                        <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${
                          trip.status === 'Confirmed' 
                            ? 'bg-green-100 text-green-700' 
                            : trip.status === 'Pending'
                            ? 'bg-yellow-100 text-yellow-700'
                            : 'bg-gray-100 text-gray-700'
                        }`}>
                          {trip.status}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-gray-900 font-semibold">Quick Actions</h2>
              </div>
              <div className="p-6 space-y-3">
                <button 
                  onClick={() => navigate('create-itinerary')}
                  className="w-full bg-teal-600 text-white px-4 py-3 rounded-lg hover:bg-teal-700 flex items-center justify-center gap-2 font-medium transition-colors"
                >
                  <Sparkles className="w-5 h-5" />
                  New AI Itinerary
                </button>
                <button 
                  onClick={() => navigate('clients')}
                  className="w-full border-2 border-gray-200 text-gray-700 px-4 py-3 rounded-lg hover:border-gray-300 hover:bg-gray-50 flex items-center justify-center gap-2 font-medium transition-colors"
                >
                  <Users className="w-5 h-5" />
                  Add New Client
                </button>
                <button 
                  onClick={() => navigate('quotations')}
                  className="w-full border-2 border-gray-200 text-gray-700 px-4 py-3 rounded-lg hover:border-gray-300 hover:bg-gray-50 flex items-center justify-center gap-2 font-medium transition-colors"
                >
                  <DollarSign className="w-5 h-5" />
                  Create Quotation
                </button>
              </div>

              <div className="p-6 border-t border-gray-200">
                <h3 className="text-gray-900 mb-4 font-medium">Recent Activity</h3>
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <div className="w-2 h-2 bg-teal-600 rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <p className="text-gray-900 text-sm font-medium">New quotation sent</p>
                      <p className="text-gray-500 text-xs">Sarah Johnson • 2h ago</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <p className="text-gray-900 text-sm font-medium">Itinerary updated</p>
                      <p className="text-gray-500 text-xs">Michael Chen • 4h ago</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <p className="text-gray-900 text-sm font-medium">Payment received</p>
                      <p className="text-gray-500 text-xs">Emma Williams • 1d ago</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
