import { useState } from 'react';
import { 
  Save, 
  ArrowLeft,
  Upload,
  Plus,
  Trash2,
  Car,
  Users,
  Loader2
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useForm, useFieldArray } from 'react-hook-form';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { transportService } from '../services/transportService';
import { supabase } from '../utils/supabase/client';
import { toast } from 'sonner';

interface TransportForm {
  name: string;
  service_type: string;
  operating_area: string;
  description: string;
  contact_name: string;
  phone: string;
  whatsapp: string;
  email: string;
  emergency_contact: string;
  website: string;
  fleet: {
    type: string;
    make_model: string;
    max_passengers: number;
    max_luggage: number;
    features: string[]; // Stored as array of strings
    photo_url: string;
  }[];
  pricing_model: string;
  base_rate: number;
  routes: {
    route: string;
    price: number;
  }[];
  additional_charges: string;
  drivers: {
    name: string;
    phone: string;
    license: string;
    status: string;
  }[];
  service_details: {
    is_24_7: boolean;
    meet_greet: boolean;
    advance_booking: string;
    cancellation_policy: string;
    notes: string;
  };
}

export function TransportMaintenance() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { register, control, handleSubmit, formState: { errors } } = useForm<TransportForm>({
    defaultValues: {
      name: '',
      service_type: '',
      operating_area: '',
      description: '',
      contact_name: '',
      phone: '',
      whatsapp: '',
      email: '',
      emergency_contact: '',
      website: '',
      fleet: [],
      pricing_model: 'Per Transfer (One-way)',
      base_rate: 0,
      routes: [],
      additional_charges: '',
      drivers: [],
      service_details: {
        is_24_7: false,
        meet_greet: false,
        advance_booking: '24 hours',
        cancellation_policy: 'Free cancellation up to 24h',
        notes: ''
      }
    }
  });

  const { fields: fleetFields, append: appendFleet, remove: removeFleet } = useFieldArray({
    control,
    name: "fleet"
  });

  const { fields: routeFields, append: appendRoute, remove: removeRoute } = useFieldArray({
    control,
    name: "routes"
  });

  const { fields: driverFields, append: appendDriver, remove: removeDriver } = useFieldArray({
    control,
    name: "drivers"
  });

  const createMutation = useMutation({
    mutationFn: transportService.createTransportProvider,
    onSuccess: () => {
      toast.success('Transport provider saved successfully');
      queryClient.invalidateQueries({ queryKey: ['transport_providers'] });
      navigate('/dashboard/suppliers');
    },
    onError: (error) => {
      console.error('Submission error:', error);
      toast.error('Failed to save transport provider: ' + error.message);
      setIsSubmitting(false);
    }
  });

  const onSubmit = async (data: TransportForm) => {
    setIsSubmitting(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        toast.error('You must be logged in to save data');
        setIsSubmitting(false);
        return;
      }

      // Format data for Supabase
      // Ensure numeric fields are numbers
      const formattedData = {
        ...data,
        base_rate: Number(data.base_rate) || 0,
        fleet: data.fleet.map(v => ({
          ...v,
          max_passengers: Number(v.max_passengers) || 0,
          max_luggage: Number(v.max_luggage) || 0
        })),
        routes: data.routes.map(r => ({
          ...r,
          price: Number(r.price) || 0
        })),
        user_id: user.id
      };

      createMutation.mutate(formattedData);
    } catch (error: any) {
      console.error('Error preparing submission:', error);
      toast.error('An unexpected error occurred');
      setIsSubmitting(false);
    }
  };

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
                <h1 className="text-gray-900">Add New Transport Operator</h1>
                <p className="text-gray-600">Enter transport operator and fleet details</p>
              </div>
              <button 
                type="submit"
                disabled={isSubmitting}
                className="flex items-center gap-2 px-6 py-3 bg-teal-600 text-white hover:bg-teal-700 rounded-lg disabled:opacity-50"
              >
                {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
                Save Operator
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="p-8 max-w-5xl">
            <div className="space-y-6">
              {/* Basic Information */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-gray-900 mb-6">Operator Information</h2>
                <div className="grid grid-cols-2 gap-6">
                  <div className="col-span-2">
                    <label className="block text-gray-700 mb-2">Company/Operator Name *</label>
                    <input
                      {...register('name', { required: 'Company name is required' })}
                      type="text"
                      placeholder="e.g., Island Express Transport"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                    {errors.name && <span className="text-red-500 text-sm">{errors.name.message}</span>}
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2">Service Type *</label>
                    <select 
                      {...register('service_type', { required: 'Service type is required' })}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    >
                      <option value="">-- Select Type --</option>
                      <option>Private Car/Van Service</option>
                      <option>Airport Transfer</option>
                      <option>Chauffeur Service</option>
                      <option>Bus/Coach Service</option>
                      <option>Water Transfer (Boat/Speedboat)</option>
                      <option>Seaplane Service</option>
                      <option>Helicopter Service</option>
                      <option>Train Service</option>
                    </select>
                    {errors.service_type && <span className="text-red-500 text-sm">{errors.service_type.message}</span>}
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2">Operating Area</label>
                    <input
                      {...register('operating_area')}
                      type="text"
                      placeholder="e.g., Maldives, Male Atoll"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                  </div>

                  <div className="col-span-2">
                    <label className="block text-gray-700 mb-2">Company Description</label>
                    <textarea
                      {...register('description')}
                      placeholder="Describe the operator, their services, reliability..."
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
                    <label className="block text-gray-700 mb-2">Primary Contact Name</label>
                    <input
                      {...register('contact_name')}
                      type="text"
                      placeholder="Name of main contact person"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2">Phone Number</label>
                    <input
                      {...register('phone')}
                      type="tel"
                      placeholder="+1 234 567 8900"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2">WhatsApp Number</label>
                    <input
                      {...register('whatsapp')}
                      type="tel"
                      placeholder="+1 234 567 8900"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2">Email Address</label>
                    <input
                      {...register('email')}
                      type="email"
                      placeholder="bookings@transport.com"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2">Emergency Contact</label>
                    <input
                      {...register('emergency_contact')}
                      type="tel"
                      placeholder="24/7 emergency number"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2">Website</label>
                    <input
                      {...register('website')}
                      type="url"
                      placeholder="www.transport.com"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                  </div>
                </div>
              </div>

              {/* Fleet/Vehicle Details */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-gray-900">Fleet & Vehicles</h2>
                  <button 
                    type="button"
                    onClick={() => appendFleet({
                      type: '',
                      make_model: '',
                      max_passengers: 4,
                      max_luggage: 2,
                      features: [],
                      photo_url: ''
                    })}
                    className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white hover:bg-teal-700 rounded-lg"
                  >
                    <Plus className="w-4 h-4" />
                    Add Vehicle
                  </button>
                </div>

                <div className="space-y-4">
                  {fleetFields.map((field, index) => (
                    <div key={field.id} className="border-2 border-gray-200 rounded-lg p-4">
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div>
                          <label className="block text-gray-700 mb-2">Vehicle Type *</label>
                          <select 
                            {...register(`fleet.${index}.type` as const, { required: true })}
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                          >
                            <option value="">-- Select Vehicle --</option>
                            <option>Sedan (4 passengers)</option>
                            <option>SUV (6 passengers)</option>
                            <option>Van (8-12 passengers)</option>
                            <option>Minibus (15-20 passengers)</option>
                            <option>Coach (30+ passengers)</option>
                            <option>Speedboat</option>
                            <option>Luxury Yacht</option>
                            <option>Seaplane</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-gray-700 mb-2">Vehicle Make & Model</label>
                          <input
                            {...register(`fleet.${index}.make_model` as const)}
                            type="text"
                            placeholder="e.g., Toyota Hiace 2023"
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                          />
                        </div>

                        <div>
                          <label className="block text-gray-700 mb-2">Max Passengers *</label>
                          <input
                            {...register(`fleet.${index}.max_passengers` as const)}
                            type="number"
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                          />
                        </div>

                        <div>
                          <label className="block text-gray-700 mb-2">Max Luggage</label>
                          <input
                            {...register(`fleet.${index}.max_luggage` as const)}
                            type="number"
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                          />
                        </div>
                      </div>

                      <div className="flex justify-end">
                        <button 
                          type="button"
                          onClick={() => removeFleet(index)}
                          className="text-red-600 hover:bg-red-50 px-3 py-2 rounded-lg flex items-center gap-2"
                        >
                          <Trash2 className="w-4 h-4" />
                          Remove Vehicle
                        </button>
                      </div>
                    </div>
                  ))}
                  {fleetFields.length === 0 && (
                    <p className="text-center text-gray-500 py-4">No vehicles added yet.</p>
                  )}
                </div>
              </div>

              {/* Pricing */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-gray-900 mb-6">Pricing Structure</h2>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 mb-2">Pricing Model *</label>
                    <select 
                      {...register('pricing_model')}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    >
                      <option>Per Transfer (One-way)</option>
                      <option>Per Hour</option>
                      <option>Per Day</option>
                      <option>Per Kilometer</option>
                      <option>Fixed Route Price</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2">Base Rate</label>
                    <div className="flex">
                      <span className="inline-flex items-center px-3 border border-r-0 border-gray-300 bg-gray-50 rounded-l-lg">$</span>
                      <input
                        {...register('base_rate')}
                        type="number"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-r-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                      />
                    </div>
                  </div>

                  <div className="col-span-2">
                    <label className="block text-gray-700 mb-2">Popular Routes & Pricing</label>
                    <div className="space-y-3">
                      {routeFields.map((field, index) => (
                        <div key={field.id} className="flex gap-3">
                          <input
                            {...register(`routes.${index}.route` as const)}
                            type="text"
                            placeholder="Route (e.g., Airport to Hotel)"
                            className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                          />
                          <div className="flex">
                            <span className="inline-flex items-center px-3 border border-r-0 border-gray-300 bg-gray-50 rounded-l-lg">$</span>
                            <input
                              {...register(`routes.${index}.price` as const)}
                              type="number"
                              placeholder="Price"
                              className="w-32 px-4 py-2.5 border border-gray-300 rounded-r-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                            />
                          </div>
                          <button 
                            type="button"
                            onClick={() => removeRoute(index)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                      <button 
                        type="button"
                        onClick={() => appendRoute({ route: '', price: 0 })}
                        className="flex items-center gap-2 text-teal-600 hover:text-teal-700"
                      >
                        <Plus className="w-4 h-4" />
                        Add Route
                      </button>
                    </div>
                  </div>

                  <div className="col-span-2">
                    <label className="block text-gray-700 mb-2">Additional Charges</label>
                    <textarea
                      {...register('additional_charges')}
                      placeholder="Enter details about waiting charges, overtime fees, tolls, parking fees, etc."
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600 min-h-20 resize-none"
                    />
                  </div>
                </div>
              </div>

              {/* Driver Information */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-gray-900">Assigned Drivers</h2>
                  <button 
                    type="button"
                    onClick={() => appendDriver({ name: '', phone: '', license: '', status: 'Available' })}
                    className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white hover:bg-teal-700 rounded-lg"
                  >
                    <Plus className="w-4 h-4" />
                    Add Driver
                  </button>
                </div>

                <div className="space-y-3">
                  {driverFields.map((field, index) => (
                    <div key={field.id} className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
                      <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                        <Users className="w-6 h-6 text-gray-500" />
                      </div>
                      <div className="flex-1 grid grid-cols-2 gap-4">
                        <input
                          {...register(`drivers.${index}.name` as const)}
                          placeholder="Driver Name"
                          className="px-3 py-2 border border-gray-300 rounded-lg"
                        />
                        <input
                          {...register(`drivers.${index}.phone` as const)}
                          placeholder="Phone"
                          className="px-3 py-2 border border-gray-300 rounded-lg"
                        />
                      </div>
                      <div className="text-right">
                        <input
                          {...register(`drivers.${index}.license` as const)}
                          placeholder="License #"
                          className="px-3 py-2 border border-gray-300 rounded-lg mb-1 text-right"
                        />
                      </div>
                      <button 
                        type="button"
                        onClick={() => removeDriver(index)}
                        className="text-red-600 hover:bg-red-50 p-2 rounded-lg"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                  {driverFields.length === 0 && (
                    <p className="text-center text-gray-500 py-4">No drivers added yet.</p>
                  )}
                </div>
              </div>

              {/* Service Details */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-gray-900 mb-6">Service Details</h2>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        {...register('service_details.is_24_7')}
                        type="checkbox"
                        className="w-5 h-5 text-teal-600 rounded focus:ring-2 focus:ring-teal-600"
                      />
                      <span className="text-gray-900">24/7 Availability</span>
                    </label>
                  </div>

                  <div>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        {...register('service_details.meet_greet')}
                        type="checkbox"
                        className="w-5 h-5 text-teal-600 rounded focus:ring-2 focus:ring-teal-600"
                      />
                      <span className="text-gray-900">Meet & Greet Service</span>
                    </label>
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2">Advance Booking Required</label>
                    <select 
                      {...register('service_details.advance_booking')}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    >
                      <option>No advance booking needed</option>
                      <option>24 hours</option>
                      <option>48 hours</option>
                      <option>72 hours</option>
                      <option>1 week</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2">Cancellation Policy</label>
                    <select 
                      {...register('service_details.cancellation_policy')}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    >
                      <option>Free cancellation up to 24h</option>
                      <option>Free cancellation up to 48h</option>
                      <option>50% charge if cancelled within 24h</option>
                      <option>No refund</option>
                    </select>
                  </div>

                  <div className="col-span-2">
                    <label className="block text-gray-700 mb-2">Special Notes / Terms</label>
                    <textarea
                      {...register('service_details.notes')}
                      placeholder="Any special terms, conditions, or important information..."
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600 min-h-20 resize-none"
                    />
                  </div>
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
                  Save Operator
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
