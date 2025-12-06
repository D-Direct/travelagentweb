import { useState } from 'react';
import { Sidebar } from './Sidebar';
import { 
  Search, 
  Filter, 
  Plus,
  FileText,
  Eye,
  Edit,
  Share2,
  Download,
  Copy,
  Trash2,
  MoreVertical
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import { useQuery } from '@tanstack/react-query';
import { itineraryService } from '../services/api';

export function MyItineraries() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'draft' | 'sent' | 'archived' | 'templates'>('draft');

  const { data: itinerariesData = [], isLoading } = useQuery({
    queryKey: ['itineraries'],
    queryFn: itineraryService.getItineraries
  });

  if (isLoading) return <div>Loading itineraries...</div>;

  const itineraries = itinerariesData.map((itin: any) => ({
    id: itin.id,
    title: itin.title,
    client: itin.clients?.name || 'Unknown Client',
    destination: itin.destination,
    days: itin.days,
    dates: `${itin.start_date} - ${itin.end_date}`,
    value: `$${itin.total_value}`,
    status: itin.status,
    lastModified: new Date(itin.updated_at).toLocaleDateString(),
    aiGenerated: itin.ai_generated
  }));

  const filteredItineraries = itineraries.filter(itin => {
    if (activeTab === 'draft') return itin.status === 'draft';
    if (activeTab === 'sent') return itin.status === 'sent';
    return true;
  });

  return (
    <div className="flex h-full bg-gray-50">
      <div className="flex-1 overflow-auto">
        {/* Header */}
        <div className="bg-white border-b px-8 py-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-gray-900">My Itineraries</h1>
              <p className="text-gray-600">Manage all your travel itineraries</p>
            </div>
            <button 
              onClick={() => navigate('/dashboard/create-itinerary')}
              className="flex items-center gap-2 px-6 py-3 bg-teal-600 text-white hover:bg-teal-700 rounded-lg"
            >
              <Plus className="w-5 h-5" />
              Create New
            </button>
          </div>

          {/* Tabs */}
          <div className="flex gap-6 border-b -mb-px">
            <button
              onClick={() => setActiveTab('draft')}
              className={`pb-3 border-b-2 transition-colors ${
                activeTab === 'draft'
                  ? 'border-teal-600 text-teal-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Draft (2)
            </button>
            <button
              onClick={() => setActiveTab('sent')}
              className={`pb-3 border-b-2 transition-colors ${
                activeTab === 'sent'
                  ? 'border-teal-600 text-teal-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Sent (2)
            </button>
            <button
              onClick={() => setActiveTab('archived')}
              className={`pb-3 border-b-2 transition-colors ${
                activeTab === 'archived'
                  ? 'border-teal-600 text-teal-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Archived (0)
            </button>
            <button
              onClick={() => setActiveTab('templates')}
              className={`pb-3 border-b-2 transition-colors ${
                activeTab === 'templates'
                  ? 'border-teal-600 text-teal-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Templates (4)
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          {/* Search and Filter */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search itineraries..."
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </div>
            <button className="flex items-center gap-2 px-4 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Filter className="w-5 h-5" />
              Filters
            </button>
          </div>

          {/* Itineraries Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredItineraries.map((itinerary) => (
              <div
                key={itinerary.id}
                className="bg-white rounded-xl border border-gray-200 hover:shadow-lg transition-shadow"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-gray-900">{itinerary.title}</h3>
                        {itinerary.aiGenerated && (
                          <span className="inline-flex items-center gap-1 px-2 py-1 bg-teal-100 text-teal-700 rounded-full">
                            <FileText className="w-3 h-3" />
                            <span>AI</span>
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-4 text-gray-600">
                        <span>Client: {itinerary.client}</span>
                        <span>•</span>
                        <span>{itinerary.days} days</span>
                      </div>
                    </div>
                    <button className="text-gray-400 hover:text-gray-600">
                      <MoreVertical className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-4 p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="text-gray-600 mb-1">Destination</p>
                      <p className="text-gray-900">{itinerary.destination}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 mb-1">Travel Dates</p>
                      <p className="text-gray-900">{itinerary.dates}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 mb-1">Package Value</p>
                      <p className="text-gray-900">{itinerary.value}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 mb-1">Last Modified</p>
                      <p className="text-gray-900">{itinerary.lastModified}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => navigate(`/dashboard/itinerary-builder/${itinerary.id}`)}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-teal-600 text-white hover:bg-teal-700 rounded-lg"
                    >
                      <Edit className="w-4 h-4" />
                      Edit
                    </button>
                    <button className="flex items-center justify-center px-4 py-2 border border-gray-300 hover:bg-gray-50 rounded-lg">
                      <Eye className="w-4 h-4" />
                    </button>
                    <button className="flex items-center justify-center px-4 py-2 border border-gray-300 hover:bg-gray-50 rounded-lg">
                      <Share2 className="w-4 h-4" />
                    </button>
                    <button className="flex items-center justify-center px-4 py-2 border border-gray-300 hover:bg-gray-50 rounded-lg">
                      <Download className="w-4 h-4" />
                    </button>
                    <button className="flex items-center justify-center px-4 py-2 border border-gray-300 hover:bg-gray-50 rounded-lg">
                      <Copy className="w-4 h-4" />
                    </button>
                    <button className="flex items-center justify-center px-4 py-2 border border-gray-300 hover:bg-red-50 text-red-600 rounded-lg">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredItineraries.length === 0 && (
            <div className="text-center py-12">
              <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-gray-900 mb-2">No itineraries found</h3>
              <p className="text-gray-600 mb-6">Create your first itinerary to get started</p>
              <button 
                onClick={() => navigate('/dashboard/create-itinerary')}
                className="inline-flex items-center gap-2 px-6 py-3 bg-teal-600 text-white hover:bg-teal-700 rounded-lg"
              >
                <Plus className="w-5 h-5" />
                Create Itinerary
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
