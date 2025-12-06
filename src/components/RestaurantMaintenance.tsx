import { Sidebar } from './Sidebar';
import { 
  Save, 
  ArrowLeft,
  Upload,
  Plus,
  Trash2,
  Star,
  Clock,
  DollarSign
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function RestaurantMaintenance() {
  const navigate = useNavigate();
  const cuisineTypes = [
    'Asian', 'Chinese', 'Indian', 'Italian', 'Japanese', 'Thai', 
    'Mediterranean', 'Seafood', 'International', 'Local/Traditional',
    'Vegetarian/Vegan', 'BBQ & Grill', 'Fine Dining', 'Casual Dining',
    'Cafe & Bakery', 'Street Food'
  ];

  return (
    <div className="flex h-full bg-gray-50">
      <div className="flex-1 overflow-auto">
        {/* Header */}
        <div className="bg-white border-b px-8 py-6">
          <div className="flex items-center gap-4 mb-4">
            <button 
              onClick={() => navigate('/dashboard/suppliers')}
              className="p-2 hover:bg-gray-100 rounded-lg"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="flex-1">
              <h1 className="text-gray-900">Add New Restaurant</h1>
              <p className="text-gray-600">Enter restaurant details and dining options</p>
            </div>
            <button className="flex items-center gap-2 px-6 py-3 bg-teal-600 text-white hover:bg-teal-700 rounded-lg">
              <Save className="w-5 h-5" />
              Save Restaurant
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 max-w-5xl">
          <div className="space-y-6">
            {/* Basic Information */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-gray-900 mb-6">Restaurant Information</h2>
              <div className="grid grid-cols-2 gap-6">
                <div className="col-span-2">
                  <label className="block text-gray-700 mb-2">Restaurant Name *</label>
                  <input
                    type="text"
                    placeholder="e.g., Ocean View Restaurant & Bar"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Dining Type *</label>
                  <select className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600">
                    <option>-- Select Type --</option>
                    <option>Fine Dining</option>
                    <option>Casual Dining</option>
                    <option>Buffet</option>
                    <option>Cafe</option>
                    <option>Beach/Poolside</option>
                    <option>Rooftop</option>
                    <option>Food Court</option>
                    <option>Quick Service</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Price Range *</label>
                  <select className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600">
                    <option>$ - Budget (Under $15/person)</option>
                    <option>$$ - Moderate ($15-$40/person)</option>
                    <option>$$$ - Upscale ($40-$80/person)</option>
                    <option>$$$$ - Luxury ($80+/person)</option>
                  </select>
                </div>

                <div className="col-span-2">
                  <label className="block text-gray-700 mb-2">Cuisine Types *</label>
                  <div className="grid grid-cols-4 gap-3">
                    {cuisineTypes.map((cuisine) => (
                      <label key={cuisine} className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          className="w-4 h-4 text-teal-600 rounded focus:ring-2 focus:ring-teal-600"
                        />
                        <span className="text-gray-700">{cuisine}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="col-span-2">
                  <label className="block text-gray-700 mb-2">Full Address *</label>
                  <input
                    type="text"
                    placeholder="Street address"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600 mb-3"
                  />
                  <div className="grid grid-cols-3 gap-3">
                    <input
                      type="text"
                      placeholder="City"
                      className="px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                    <input
                      type="text"
                      placeholder="State/Province"
                      className="px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                    <input
                      type="text"
                      placeholder="Country"
                      className="px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                  </div>
                </div>

                <div className="col-span-2">
                  <label className="block text-gray-700 mb-2">Description</label>
                  <textarea
                    placeholder="Describe the restaurant, ambiance, signature dishes, special features..."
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
                    type="text"
                    placeholder="Manager/owner name"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Phone Number *</label>
                  <input
                    type="tel"
                    placeholder="+1 234 567 8900"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Reservation Number</label>
                  <input
                    type="tel"
                    placeholder="Dedicated reservation line"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Email Address *</label>
                  <input
                    type="email"
                    placeholder="info@restaurant.com"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Website</label>
                  <input
                    type="url"
                    placeholder="www.restaurant.com"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Social Media</label>
                  <input
                    type="text"
                    placeholder="Instagram handle"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                  />
                </div>
              </div>
            </div>

            {/* Operating Hours */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-gray-900 mb-6">Operating Hours</h2>
              <div className="space-y-4">
                {[
                  { day: 'Monday', open: true },
                  { day: 'Tuesday', open: true },
                  { day: 'Wednesday', open: true },
                  { day: 'Thursday', open: true },
                  { day: 'Friday', open: true },
                  { day: 'Saturday', open: true },
                  { day: 'Sunday', open: true }
                ].map((dayInfo) => (
                  <div key={dayInfo.day} className="flex items-center gap-4">
                    <div className="w-32">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          defaultChecked={dayInfo.open}
                          className="w-4 h-4 text-teal-600 rounded"
                        />
                        <span className="text-gray-900">{dayInfo.day}</span>
                      </label>
                    </div>
                    <div className="flex gap-3 items-center flex-1">
                      <input
                        type="time"
                        defaultValue="11:00"
                        className="px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                      />
                      <span className="text-gray-600">to</span>
                      <input
                        type="time"
                        defaultValue="23:00"
                        className="px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 mb-2">Lunch Hours</label>
                  <div className="flex gap-3 items-center">
                    <input
                      type="time"
                      defaultValue="12:00"
                      className="px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                    <span className="text-gray-600">to</span>
                    <input
                      type="time"
                      defaultValue="15:00"
                      className="px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Dinner Hours</label>
                  <div className="flex gap-3 items-center">
                    <input
                      type="time"
                      defaultValue="18:00"
                      className="px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                    <span className="text-gray-600">to</span>
                    <input
                      type="time"
                      defaultValue="23:00"
                      className="px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Capacity & Seating */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-gray-900 mb-6">Capacity & Seating Options</h2>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 mb-2">Total Seating Capacity</label>
                  <input
                    type="number"
                    placeholder="120"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Private Dining Rooms</label>
                  <input
                    type="number"
                    placeholder="2"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                  />
                </div>

                <div className="col-span-2">
                  <label className="block text-gray-700 mb-2">Seating Options Available</label>
                  <div className="grid grid-cols-3 gap-3">
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4 text-teal-600 rounded" />
                      <span className="text-gray-700">Indoor Seating</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4 text-teal-600 rounded" />
                      <span className="text-gray-700">Outdoor/Terrace</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4 text-teal-600 rounded" />
                      <span className="text-gray-700">Bar Seating</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4 text-teal-600 rounded" />
                      <span className="text-gray-700">Beach/Poolside</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4 text-teal-600 rounded" />
                      <span className="text-gray-700">Rooftop</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4 text-teal-600 rounded" />
                      <span className="text-gray-700">Private Cabanas</span>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      className="w-5 h-5 text-teal-600 rounded focus:ring-2 focus:ring-teal-600"
                    />
                    <span className="text-gray-900">Reservation Required</span>
                  </label>
                </div>

                <div>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      className="w-5 h-5 text-teal-600 rounded focus:ring-2 focus:ring-teal-600"
                    />
                    <span className="text-gray-900">Walk-ins Welcome</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Features & Amenities */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-gray-900 mb-6">Features & Amenities</h2>
              <div className="grid grid-cols-3 gap-4">
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="w-4 h-4 text-teal-600 rounded" />
                  <span className="text-gray-700">WiFi Available</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="w-4 h-4 text-teal-600 rounded" />
                  <span className="text-gray-700">Air Conditioned</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="w-4 h-4 text-teal-600 rounded" />
                  <span className="text-gray-700">Live Music</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="w-4 h-4 text-teal-600 rounded" />
                  <span className="text-gray-700">Ocean View</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="w-4 h-4 text-teal-600 rounded" />
                  <span className="text-gray-700">Kids Menu</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="w-4 h-4 text-teal-600 rounded" />
                  <span className="text-gray-700">Vegetarian Options</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="w-4 h-4 text-teal-600 rounded" />
                  <span className="text-gray-700">Vegan Options</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="w-4 h-4 text-teal-600 rounded" />
                  <span className="text-gray-700">Halal Food</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="w-4 h-4 text-teal-600 rounded" />
                  <span className="text-gray-700">Gluten-Free Options</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="w-4 h-4 text-teal-600 rounded" />
                  <span className="text-gray-700">Wheelchair Accessible</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="w-4 h-4 text-teal-600 rounded" />
                  <span className="text-gray-700">Parking Available</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="w-4 h-4 text-teal-600 rounded" />
                  <span className="text-gray-700">Valet Parking</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="w-4 h-4 text-teal-600 rounded" />
                  <span className="text-gray-700">Full Bar</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="w-4 h-4 text-teal-600 rounded" />
                  <span className="text-gray-700">Wine Selection</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="w-4 h-4 text-teal-600 rounded" />
                  <span className="text-gray-700">Cocktail Menu</span>
                </label>
              </div>
            </div>

            {/* Pricing & Packages */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-gray-900 mb-6">Pricing & Special Packages</h2>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 mb-2">Average Cost Per Person</label>
                  <div className="flex">
                    <span className="inline-flex items-center px-3 border border-r-0 border-gray-300 bg-gray-50 rounded-l-lg">$</span>
                    <input
                      type="number"
                      placeholder="45"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-r-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Group Commission Rate</label>
                  <div className="flex">
                    <input
                      type="number"
                      placeholder="10"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                    <span className="inline-flex items-center px-3 border border-l-0 border-gray-300 bg-gray-50 rounded-r-lg">%</span>
                  </div>
                </div>

                <div className="col-span-2">
                  <label className="block text-gray-700 mb-2">Special Packages (e.g., buffet, set menu)</label>
                  <div className="space-y-3">
                    <div className="flex gap-3">
                      <input
                        type="text"
                        placeholder="Package name (e.g., Sunday Brunch Buffet)"
                        className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                      />
                      <div className="flex">
                        <span className="inline-flex items-center px-3 border border-r-0 border-gray-300 bg-gray-50 rounded-l-lg">$</span>
                        <input
                          type="number"
                          placeholder="Price"
                          className="w-32 px-4 py-2.5 border border-gray-300 rounded-r-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                        />
                      </div>
                      <button className="text-red-600 hover:bg-red-50 p-2 rounded-lg">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <button className="flex items-center gap-2 text-teal-600 hover:text-teal-700">
                      <Plus className="w-4 h-4" />
                      Add Package
                    </button>
                  </div>
                </div>

                <div className="col-span-2">
                  <label className="block text-gray-700 mb-2">Dress Code / Special Requirements</label>
                  <textarea
                    placeholder="Smart casual, no beachwear, reservations for groups of 6+..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600 min-h-20 resize-none"
                  />
                </div>
              </div>
            </div>

            {/* Reviews & Rating */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-gray-900 mb-6">Reviews & Rating</h2>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 mb-2">Your Rating</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        className="p-2 border-2 border-gray-300 rounded-lg hover:border-yellow-400 hover:bg-yellow-50"
                      >
                        <Star className="w-6 h-6 text-gray-400" />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Google/TripAdvisor Rating</label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    max="5"
                    placeholder="4.5"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                  />
                </div>

                <div className="col-span-2">
                  <label className="block text-gray-700 mb-2">Your Notes / Experience</label>
                  <textarea
                    placeholder="Share your personal experience, recommended dishes, best times to visit..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600 min-h-24 resize-none"
                  />
                </div>
              </div>
            </div>

            {/* Photos */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-gray-900 mb-6">Restaurant Photos</h2>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-teal-600 cursor-pointer">
                <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-900 mb-2">Click to upload restaurant photos</p>
                <p className="text-gray-600">or drag and drop</p>
                <p className="text-gray-500 mt-2">Interior, exterior, food photos • PNG, JPG up to 10MB</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-4 pt-6">
              <button className="flex items-center gap-2 px-8 py-3 bg-teal-600 text-white hover:bg-teal-700 rounded-lg">
                <Save className="w-5 h-5" />
                Save Restaurant
              </button>
              <button 
                onClick={() => navigate('/dashboard/suppliers')}
                className="px-8 py-3 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
