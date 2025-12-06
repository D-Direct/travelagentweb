import { useState } from 'react';
import { Sidebar } from './Sidebar';
import { 
  Search, 
  Plus,
  Mail,
  Phone,
  MapPin,
  Calendar,
  FileText,
  DollarSign,
  Edit,
  Trash2,
  MoreVertical,
  User
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import { useQuery } from '@tanstack/react-query';
import { clientService } from '../services/api';

export function ClientManagement() {
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const { data: clients = [], isLoading } = useQuery({
    queryKey: ['clients'],
    queryFn: clientService.getClients
  });

  if (isLoading) return <div>Loading clients...</div>;

  return (
    <div className="flex h-full bg-gray-50">
      <div className="flex-1 overflow-auto">
        {/* Header */}
        <div className="bg-white border-b px-8 py-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-gray-900">Client Management</h1>
              <p className="text-gray-600">Manage your client relationships and travel history</p>
            </div>
            <button className="flex items-center gap-2 px-6 py-3 bg-teal-600 text-white hover:bg-teal-700 rounded-lg">
              <Plus className="w-5 h-5" />
              Add Client
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          {/* Search and Filters */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search clients by name, email, or location..."
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </div>
            <button className="px-4 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50">
              All Clients
            </button>
            <button className="px-4 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50">
              Sort by: Recent
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <p className="text-gray-600 mb-1">Total Clients</p>
              <p className="text-3xl text-gray-900">86</p>
              <p className="text-green-600 mt-2">+12 this month</p>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <p className="text-gray-600 mb-1">Active Bookings</p>
              <p className="text-3xl text-gray-900">24</p>
              <p className="text-gray-600 mt-2">Across all clients</p>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <p className="text-gray-600 mb-1">Total Revenue</p>
              <p className="text-3xl text-gray-900">$43,800</p>
              <p className="text-green-600 mt-2">+8% this month</p>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <p className="text-gray-600 mb-1">Avg. Booking Value</p>
              <p className="text-3xl text-gray-900">$10,950</p>
              <p className="text-gray-600 mt-2">Per client</p>
            </div>
          </div>

          {/* Client Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {clients.map((client) => (
              <div key={client.id} className="bg-white rounded-xl border border-gray-200 hover:shadow-lg transition-shadow">
                <div className="p-6">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <User className="w-8 h-8 text-teal-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-gray-900 mb-1">{client.name}</h3>
                          <span className={`inline-block px-2 py-1 rounded-full ${
                            client.status === 'Active' 
                              ? 'bg-green-100 text-green-700'
                              : 'bg-blue-100 text-blue-700'
                          }`}>
                            {client.status}
                          </span>
                        </div>
                        <button className="text-gray-400 hover:text-gray-600">
                          <MoreVertical className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Mail className="w-4 h-4" />
                      <span>{client.email}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Phone className="w-4 h-4" />
                      <span>{client.phone}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <MapPin className="w-4 h-4" />
                      <span>{client.location}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-4 p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="text-gray-600 mb-1">Total Bookings</p>
                      <p className="text-gray-900">{client.totalBookings}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 mb-1">Total Revenue</p>
                      <p className="text-gray-900">${client.totalRevenue.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 mb-1">Last Booking</p>
                      <p className="text-gray-900">{client.lastBooking}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 mb-1">Upcoming Trip</p>
                      <p className="text-gray-900">{client.upcomingTrip}</p>
                    </div>
                  </div>

                  {/* Preferences */}
                  <div className="mb-4">
                    <p className="text-gray-600 mb-2">Travel Preferences</p>
                    <div className="flex flex-wrap gap-2">
                      {client.preferences?.map((pref: string, idx: number) => (
                        <span key={idx} className="px-2 py-1 bg-teal-50 text-teal-700 rounded-full">
                          {pref}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 pt-4 border-t border-gray-200">
                    <button 
                      onClick={() => navigate('/dashboard/create-itinerary')}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-teal-600 text-white hover:bg-teal-700 rounded-lg"
                    >
                      <Calendar className="w-4 h-4" />
                      New Itinerary
                    </button>
                    <button 
                      onClick={() => navigate('/dashboard/itineraries')}
                      className="px-4 py-2 border border-gray-300 hover:bg-gray-50 rounded-lg"
                    >
                      <FileText className="w-4 h-4" />
                    </button>
                    <button className="px-4 py-2 border border-gray-300 hover:bg-gray-50 rounded-lg">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button className="px-4 py-2 border border-gray-300 hover:bg-red-50 text-red-600 rounded-lg">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
