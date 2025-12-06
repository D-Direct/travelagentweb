
import { useState } from 'react';
import { Sidebar } from './Sidebar';
import { 
  Save, 
  ArrowLeft,
  Upload,
  Plus,
  Trash2,
  Star,
  Wifi,
  Waves,
  Utensils,
  Wind,
  Car,
  Dumbbell,
  Coffee,
  Loader2
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useForm, useFieldArray } from 'react-hook-form';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { accommodationService } from '../services/api';
import { toast } from 'sonner';

export function AccommodationMaintenance() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { register, handleSubmit, control, watch, setValue } = useForm({
    defaultValues: {
      name: '',
      type: '',
      rating: 0,
      address: '',
      city: '',
      state: '',
      country: '',
      description: '',
      contact_name: '',
      phone: '',
      email: '',
      website: '',
      amenities: [] as string[],
      rooms: [{ name: '', max_occupancy: 2, description: '', rates: { low: 0, high: 0, peak: 0 } }],
      contract_status: false,
      commission_rate: 0,
      contract_start: '',
      contract_end: '',
      payment_terms: ''
    }
  });

  const { fields: roomFields, append: appendRoom, remove: removeRoom } = useFieldArray({
    control,
    name: "rooms"
  });

  const amenitiesList = [
    { id: 'wifi', label: 'Free WiFi', icon: Wifi },
    { id: 'pool', label: 'Swimming Pool', icon: Waves },
    { id: 'restaurant', label: 'Restaurant', icon: Utensils },
    { id: 'spa', label: 'Spa & Wellness', icon: Wind },
    { id: 'parking', label: 'Free Parking', icon: Car },
    { id: 'gym', label: 'Fitness Center', icon: Dumbbell },
    { id: 'breakfast', label: 'Breakfast Included', icon: Coffee },
  ];

  const createMutation = useMutation({
    mutationFn: accommodationService.createAccommodation,
    onSuccess: () => {
      toast.success('Accommodation saved successfully');
      queryClient.invalidateQueries({ queryKey: ['accommodations'] });
      navigate('/dashboard/suppliers');
    },
    onError: (error) => {
      console.error('Supabase submission error:', error);
      toast.error('Failed to save accommodation: ' + error.message);
      setIsSubmitting(false);
    }
  });

  const onSubmit = async (data: any) => {
    setIsSubmitting(true);
    
    try {
      // Get current user
      const { data: { user } } = await import('../utils/supabase/client').then(m => m.supabase.auth.getUser());

      const formattedData = {
        ...data,
        // Handle dates: convert empty strings to null
        contract_start: data.contract_start || null,
        contract_end: data.contract_end || null,
        // Handle numbers: ensure they are numbers, convert NaN to null
        commission_rate: (data.commission_rate === '' || isNaN(data.commission_rate)) ? null : Number(data.commission_rate),
        rating: (data.rating === '' || isNaN(data.rating)) ? null : Number(data.rating),
        // Ensure arrays are arrays
        amenities: data.amenities || [],
        // Sanitize rooms array
        rooms: data.rooms?.map((room: any) => ({
          ...room,
          max_occupancy: (room.max_occupancy === '' || isNaN(room.max_occupancy)) ? null : Number(room.max_occupancy),
          rates: {
            low: (room.rates?.low === '' || isNaN(room.rates?.low)) ? null : Number(room.rates.low),
            high: (room.rates?.high === '' || isNaN(room.rates?.high)) ? null : Number(room.rates.high),
            peak: (room.rates?.peak === '' || isNaN(room.rates?.peak)) ? null : Number(room.rates.peak),
          }
        })) || [],
        images: [], // Placeholder for now
        user_id: user?.id || null // Attach user ID or null
      };

      console.log('Submitting accommodation data:', formattedData);
      createMutation.mutate(formattedData);
    } catch (err) {
      console.error('Error preparing submission:', err);
      setIsSubmitting(false);
    }
  };

  const currentRating = watch('rating');

  return (
    <div className="flex h-full bg-gray-50">
      <div className="flex-1 overflow-auto">
        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Header */}
          <div className="bg-white border-b px-8 py-6">
            <div className="flex items-center gap-4 mb-4">
              <button 
                type="button"
                onClick={() => navigate('/dashboard/suppliers')}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div className="flex-1">
                <h1 className="text-gray-900">Add New Accommodation</h1>
                <p className="text-gray-600">Enter all property details and pricing information</p>
              </div>
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="flex items-center gap-2 px-6 py-3 bg-teal-600 text-white hover:bg-teal-700 rounded-lg disabled:opacity-50"
              >
                {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
                Save Property
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="p-8 max-w-5xl">
            <div className="space-y-6">
              {/* Basic Information */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-gray-900 mb-6">Basic Information</h2>
                <div className="grid grid-cols-2 gap-6">
                  <div className="col-span-2">
                    <label className="block text-gray-700 mb-2">Property Name *</label>
                    <input
                      {...register('name', { required: true })}
                      type="text"
                      placeholder="e.g., Paradise Island Resort & Spa"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2">Property Type *</label>
                    <select {...register('type')} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600">
                      <option value="">-- Select Type --</option>
                      <option value="Luxury Resort">Luxury Resort</option>
                      <option value="Beach Hotel">Beach Hotel</option>
                      <option value="City Hotel">City Hotel</option>
                      <option value="Boutique Hotel">Boutique Hotel</option>
                      <option value="Villa">Villa</option>
                      <option value="Guesthouse">Guesthouse</option>
                      <option value="Apartment">Apartment</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2">Star Rating *</label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setValue('rating', star)}
                          className={`p-3 border-2 rounded-lg hover:border-yellow-400 hover:bg-yellow-50 ${currentRating >= star ? 'border-yellow-400 bg-yellow-50' : 'border-gray-300'}`}
                        >
                          <Star className={`w-6 h-6 ${currentRating >= star ? 'text-yellow-400 fill-yellow-400' : 'text-gray-400'}`} />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="col-span-2">
                    <label className="block text-gray-700 mb-2">Full Address *</label>
                    <input
                      {...register('address')}
                      type="text"
                      placeholder="Street address"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600 mb-3"
                    />
                    <div className="grid grid-cols-3 gap-3">
                      <input
                        {...register('city')}
                        type="text"
                        placeholder="City"
                        className="px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                      />
                      <input
                        {...register('state')}
                        type="text"
                        placeholder="State/Province"
                        className="px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                      />
                      <input
                        {...register('country')}
                        type="text"
                        placeholder="Country"
                        className="px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                      />
                    </div>
                  </div>

                  <div className="col-span-2">
                    <label className="block text-gray-700 mb-2">Property Description</label>
                    <textarea
                      {...register('description')}
                      placeholder="Describe the property, its unique features, location highlights..."
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600 min-h-24 resize-none"
                    />
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-gray-900 mb-6">Contact Information</h2>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 mb-2">Contact Person</label>
                    <input
                      {...register('contact_name')}
                      type="text"
                      placeholder="Name of contact person"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2">Phone Number *</label>
                    <input
                      {...register('phone')}
                      type="tel"
                      placeholder="+1 234 567 8900"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2">Email Address *</label>
                    <input
                      {...register('email')}
                      type="email"
                      placeholder="reservations@property.com"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2">Website</label>
                    <input
                      {...register('website')}
                      type="url"
                      placeholder="www.property.com"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                  </div>
                </div>
              </div>

              {/* Amenities */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-gray-900 mb-6">Amenities & Facilities</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {amenitiesList.map((amenity) => {
                    const Icon = amenity.icon;
                    return (
                      <label key={amenity.id} className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg hover:border-teal-600 cursor-pointer">
                        <input
                          type="checkbox"
                          value={amenity.id}
                          {...register('amenities')}
                          className="w-5 h-5 text-teal-600 rounded focus:ring-2 focus:ring-teal-600"
                        />
                        <Icon className="w-5 h-5 text-gray-600" />
                        <span className="text-gray-900">{amenity.label}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Room Types & Rates */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-gray-900">Room Types & Seasonal Rates</h2>
                  <button 
                    type="button"
                    onClick={() => appendRoom({ name: '', max_occupancy: 2, description: '', rates: { low: 0, high: 0, peak: 0 } })}
                    className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white hover:bg-teal-700 rounded-lg"
                  >
                    <Plus className="w-4 h-4" />
                    Add Room Type
                  </button>
                </div>

                <div className="space-y-4">
                  {roomFields.map((field, index) => (
                    <div key={field.id} className="border-2 border-gray-200 rounded-lg p-4">
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div>
                          <label className="block text-gray-700 mb-2">Room Type Name</label>
                          <input
                            {...register(`rooms.${index}.name` as const)}
                            type="text"
                            placeholder="e.g., Deluxe Ocean View"
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                          />
                        </div>
                        <div>
                          <label className="block text-gray-700 mb-2">Max Occupancy</label>
                          <input
                            {...register(`rooms.${index}.max_occupancy` as const, { valueAsNumber: true })}
                            type="number"
                            placeholder="2"
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                          />
                        </div>
                      </div>

                      <div className="mb-4">
                        <label className="block text-gray-700 mb-2">Room Description</label>
                        <textarea
                          {...register(`rooms.${index}.description` as const)}
                          placeholder="Brief description of the room features..."
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600 min-h-20 resize-none"
                        />
                      </div>

                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <label className="block text-gray-700 mb-2">Low Season Rate</label>
                          <div className="flex">
                            <span className="inline-flex items-center px-3 border border-r-0 border-gray-300 bg-gray-50 rounded-l-lg">$</span>
                            <input
                              {...register(`rooms.${index}.rates.low` as const, { valueAsNumber: true })}
                              type="number"
                              placeholder="250"
                              className="w-full px-4 py-2.5 border border-gray-300 rounded-r-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-gray-700 mb-2">High Season Rate</label>
                          <div className="flex">
                            <span className="inline-flex items-center px-3 border border-r-0 border-gray-300 bg-gray-50 rounded-l-lg">$</span>
                            <input
                              {...register(`rooms.${index}.rates.high` as const, { valueAsNumber: true })}
                              type="number"
                              placeholder="350"
                              className="w-full px-4 py-2.5 border border-gray-300 rounded-r-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-gray-700 mb-2">Peak Season Rate</label>
                          <div className="flex">
                            <span className="inline-flex items-center px-3 border border-r-0 border-gray-300 bg-gray-50 rounded-l-lg">$</span>
                            <input
                              {...register(`rooms.${index}.rates.peak` as const, { valueAsNumber: true })}
                              type="number"
                              placeholder="450"
                              className="w-full px-4 py-2.5 border border-gray-300 rounded-r-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 flex justify-end">
                        <button 
                          type="button"
                          onClick={() => removeRoom(index)}
                          className="text-red-600 hover:bg-red-50 px-3 py-2 rounded-lg flex items-center gap-2"
                        >
                          <Trash2 className="w-4 h-4" />
                          Remove Room Type
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contract Details */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-gray-900 mb-6">Contract & Business Details</h2>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        {...register('contract_status')}
                        type="checkbox"
                        className="w-5 h-5 text-teal-600 rounded focus:ring-2 focus:ring-teal-600"
                      />
                      <span className="text-gray-900">Contracted Property</span>
                    </label>
                    <p className="text-gray-600 mt-1 ml-8">Check if you have a contract with this property</p>
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2">Commission Rate (%)</label>
                    <input
                      {...register('commission_rate', { valueAsNumber: true })}
                      type="number"
                      placeholder="10"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2">Contract Start Date</label>
                    <input
                      {...register('contract_start')}
                      type="date"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2">Contract End Date</label>
                    <input
                      {...register('contract_end')}
                      type="date"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                  </div>

                  <div className="col-span-2">
                    <label className="block text-gray-700 mb-2">Payment Terms</label>
                    <textarea
                      {...register('payment_terms')}
                      placeholder="Enter payment terms, deposit requirements, cancellation policy..."
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600 min-h-20 resize-none"
                    />
                  </div>
                </div>
              </div>

              {/* Photos */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-gray-900 mb-6">Property Photos</h2>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-teal-600 cursor-pointer">
                  <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-900 mb-2">Click to upload photos</p>
                  <p className="text-gray-600">or drag and drop</p>
                  <p className="text-gray-500 mt-2">PNG, JPG up to 10MB</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-4 pt-6">
                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="flex items-center gap-2 px-8 py-3 bg-teal-600 text-white hover:bg-teal-700 rounded-lg disabled:opacity-50"
                >
                  {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
                  Save Property
                </button>
                <button 
                  type="button"
                  onClick={() => navigate('/dashboard/suppliers')}
                  className="px-8 py-3 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
