import { useState } from 'react';
import { Sidebar } from './Sidebar';
import { 
  Search, 
  Plus,
  Star,
  MapPin,
  Phone,
  Mail,
  Globe,
  Hotel,
  Wifi,
  Coffee,
  Waves,
  Wind,
  Edit,
  Trash2,
  ExternalLink
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { accommodationService, transportService, activityService, restaurantService } from '../services/api';

export function SupplierDatabase() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState<'accommodations' | 'transport' | 'activities'>('accommodations');

  const { data: suppliers = [], isLoading } = useQuery({
    queryKey: ['suppliers', activeCategory],
    queryFn: () => supplierService.getSuppliers(activeCategory === 'accommodations' ? 'accommodation' : activeCategory === 'activities' ? 'activity' : 'transport')
  });

  if (isLoading) return <div>Loading suppliers...</div>;

  // Adapt Supabase data to component structure if needed, or update component to use new structure
  // For now, let's assume the component will need some adjustments to render the dynamic data
  // or we map the data here.
  const accommodations = suppliers.map(s => ({
    ...s,
    // Map fields if necessary, e.g.
    stars: s.rating, // Assuming rating is used as stars
    rooms: [], // Placeholder as rooms are not in the simple schema yet
    contact: s.contact_info
  }));

  const getAmenityIcon = (amenity: string) => {
    switch (amenity.toLowerCase()) {
      case 'wifi': return Wifi;
      case 'pool': return Waves;
      case 'spa': return Wind;
      case 'restaurant': 
      case 'beach access':
      case 'water sports':
      case 'gym':
        return Coffee;
      default: return Coffee;
    }
  };

  return (
    <div className="flex h-full bg-gray-50">
      <div className="flex-1 overflow-auto">
        {/* Header */}
        <div className="bg-white border-b px-8 py-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-gray-900">Supplier Database</h1>
              <p className="text-gray-600">Manage your accommodations, transport operators, and activity providers</p>
            </div>
            <button className="flex items-center gap-2 px-6 py-3 bg-teal-600 text-white hover:bg-teal-700 rounded-lg">
              <Plus className="w-5 h-5" />
              Add Supplier
            </button>
          </div>

          {/* Category Tabs */}
          <div className="flex gap-6 border-b -mb-px">
            <button
              onClick={() => setActiveCategory('accommodations')}
              className={`pb-3 border-b-2 transition-colors ${
                activeCategory === 'accommodations'
                  ? 'border-teal-600 text-teal-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Accommodations (3)
            </button>
            <button
              onClick={() => setActiveCategory('transport')}
              className={`pb-3 border-b-2 transition-colors ${
                activeCategory === 'transport'
                  ? 'border-teal-600 text-teal-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Transport Operators (5)
            </button>
            <button
              onClick={() => setActiveCategory('activities')}
              className={`pb-3 border-b-2 transition-colors ${
                activeCategory === 'activities'
                  ? 'border-teal-600 text-teal-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Activities & Guides (8)
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          {/* Search */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search suppliers..."
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </div>
            <button className="px-4 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50">
              Import CSV
            </button>
          </div>

          {/* Accommodations List */}
          <div className="space-y-6">
            {accommodations.map((hotel) => (
              <div key={hotel.id} className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
                <div className="p-6">
                  <div className="flex items-start gap-6">
                    {/* Image Placeholder */}
                    <div className="w-48 h-32 bg-gradient-to-br from-teal-100 to-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Hotel className="w-12 h-12 text-teal-600" />
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="text-gray-900">{hotel.name}</h3>
                            {hotel.contracted && (
                              <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full">
                                Contracted
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-4 text-gray-600 mb-2">
                            <div className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" />
                              <span>{hotel.location}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              {[...Array(hotel.stars)].map((_, i) => (
                                <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                              ))}
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-yellow-600">{hotel.rating} ★</span>
                            <span className="text-gray-500">({hotel.reviews} reviews)</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
                            <Edit className="w-4 h-4" />
                          </button>
                          <button className="p-2 text-gray-600 hover:bg-red-50 hover:text-red-600 rounded-lg">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Amenities */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {hotel.amenities?.map((amenity: string, idx: number) => {
                          const Icon = getAmenityIcon(amenity);
                          return (
                            <span key={idx} className="inline-flex items-center gap-1 px-3 py-1 bg-gray-100 text-gray-700 rounded-full">
                              <Icon className="w-3 h-3" />
                              {amenity}
                            </span>
                          );
                        })}
                      </div>

                      {/* Room Types & Rates */}
                      <div className="mb-4">
                        <p className="text-gray-700 mb-2">Room Types & Rates</p>
                        <div className="grid grid-cols-3 gap-3">
                          {hotel.rooms?.map((room: any, idx: number) => (
                            <div key={idx} className="p-3 bg-gray-50 rounded-lg">
                              <p className="text-gray-900 mb-1">{room.type}</p>
                              <p className="text-teal-600">${room.rate}/night</p>
                              <p className="text-gray-500">{room.season} Season</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Contact */}
                      <div className="flex items-center gap-6 text-gray-600">
                        <a href={`tel:${hotel.contact.phone}`} className="flex items-center gap-1 hover:text-teal-600">
                          <Phone className="w-4 h-4" />
                          <span>{hotel.contact.phone}</span>
                        </a>
                        <a href={`mailto:${hotel.contact.email}`} className="flex items-center gap-1 hover:text-teal-600">
                          <Mail className="w-4 h-4" />
                          <span>{hotel.contact.email}</span>
                        </a>
                        <a href={`https://${hotel.contact.website}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-teal-600">
                          <Globe className="w-4 h-4" />
                          <span>{hotel.contact.website}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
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
