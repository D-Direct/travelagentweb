import { Sidebar } from './Sidebar';
import { 
  Save, 
  ArrowLeft,
  Upload,
  Plus,
  Trash2,
  Clock,
  Users,
  AlertCircle
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function ActivityMaintenance() {
  const navigate = useNavigate();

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
              <h1 className="text-gray-900">Add New Activity / Experience</h1>
              <p className="text-gray-600">Enter activity details and provider information</p>
            </div>
            <button className="flex items-center gap-2 px-6 py-3 bg-teal-600 text-white hover:bg-teal-700 rounded-lg">
              <Save className="w-5 h-5" />
              Save Activity
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 max-w-5xl">
          <div className="space-y-6">
            {/* Basic Information */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-gray-900 mb-6">Activity Information</h2>
              <div className="grid grid-cols-2 gap-6">
                <div className="col-span-2">
                  <label className="block text-gray-700 mb-2">Activity Name *</label>
                  <input
                    type="text"
                    placeholder="e.g., Snorkeling at Coral Reef"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Activity Category *</label>
                  <select className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600">
                    <option>-- Select Category --</option>
                    <option>Water Sports & Activities</option>
                    <option>Adventure & Outdoor</option>
                    <option>Cultural & Heritage</option>
                    <option>Sightseeing & Tours</option>
                    <option>Wildlife & Nature</option>
                    <option>Wellness & Spa</option>
                    <option>Food & Culinary</option>
                    <option>Entertainment & Shows</option>
                    <option>Photography Tours</option>
                    <option>Shopping Tours</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Location / Destination</label>
                  <input
                    type="text"
                    placeholder="e.g., North Male Atoll, Maldives"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                  />
                </div>

                <div className="col-span-2">
                  <label className="block text-gray-700 mb-2">Short Description</label>
                  <textarea
                    placeholder="Brief overview of the activity (shown in listings)"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600 min-h-20 resize-none"
                  />
                </div>

                <div className="col-span-2">
                  <label className="block text-gray-700 mb-2">Full Description</label>
                  <textarea
                    placeholder="Detailed description of what guests will experience, highlights, what's included..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600 min-h-32 resize-none"
                  />
                </div>
              </div>
            </div>

            {/* Provider Information */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-gray-900 mb-6">Service Provider Information</h2>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 mb-2">Provider/Operator Name *</label>
                  <input
                    type="text"
                    placeholder="Company or guide name"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Contact Person</label>
                  <input
                    type="text"
                    placeholder="Name of contact"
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
                  <label className="block text-gray-700 mb-2">Email Address *</label>
                  <input
                    type="email"
                    placeholder="bookings@provider.com"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Website</label>
                  <input
                    type="url"
                    placeholder="www.provider.com"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">License/Certification Number</label>
                  <input
                    type="text"
                    placeholder="Tourism license number"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                  />
                </div>
              </div>
            </div>

            {/* Activity Details */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-gray-900 mb-6">Activity Details</h2>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 mb-2">Duration *</label>
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="number"
                      placeholder="4"
                      className="px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                    <select className="px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600">
                      <option>Hours</option>
                      <option>Minutes</option>
                      <option>Days</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Difficulty Level</label>
                  <select className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600">
                    <option>Easy / Beginner</option>
                    <option>Moderate</option>
                    <option>Challenging / Advanced</option>
                    <option>Expert Only</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Minimum Participants</label>
                  <input
                    type="number"
                    placeholder="2"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Maximum Participants</label>
                  <input
                    type="number"
                    placeholder="10"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Minimum Age</label>
                  <input
                    type="number"
                    placeholder="12"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Maximum Age</label>
                  <input
                    type="number"
                    placeholder="65 (or leave blank)"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                  />
                </div>

                <div className="col-span-2">
                  <label className="block text-gray-700 mb-2">What's Included</label>
                  <textarea
                    placeholder="List everything included: equipment, guide, meals, transport, insurance..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600 min-h-24 resize-none"
                  />
                </div>

                <div className="col-span-2">
                  <label className="block text-gray-700 mb-2">What to Bring</label>
                  <textarea
                    placeholder="Items guests should bring: sunscreen, comfortable shoes, camera..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600 min-h-20 resize-none"
                  />
                </div>

                <div className="col-span-2">
                  <label className="block text-gray-700 mb-2">Important Information</label>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4 text-teal-600 rounded" />
                      <span className="text-gray-700">Suitable for pregnant women</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4 text-teal-600 rounded" />
                      <span className="text-gray-700">Wheelchair accessible</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4 text-teal-600 rounded" />
                      <span className="text-gray-700">Food & drinks provided</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4 text-teal-600 rounded" />
                      <span className="text-gray-700">Hotel pickup & drop-off included</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Scheduling */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-gray-900 mb-6">Availability & Scheduling</h2>
              <div className="grid grid-cols-2 gap-6">
                <div className="col-span-2">
                  <label className="block text-gray-700 mb-2">Operating Days</label>
                  <div className="flex gap-2">
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
                      <button
                        key={day}
                        className="flex-1 py-2 border-2 border-gray-300 rounded-lg hover:border-teal-600 hover:bg-teal-50"
                      >
                        {day}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="col-span-2">
                  <label className="block text-gray-700 mb-2">Available Time Slots</label>
                  <div className="space-y-3">
                    <div className="flex gap-3 items-center">
                      <input
                        type="time"
                        defaultValue="09:00"
                        className="px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                      />
                      <span className="text-gray-600">-</span>
                      <input
                        type="time"
                        defaultValue="13:00"
                        className="px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                      />
                      <button className="text-red-600 hover:bg-red-50 p-2 rounded-lg">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <button className="flex items-center gap-2 text-teal-600 hover:text-teal-700">
                      <Plus className="w-4 h-4" />
                      Add Time Slot
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Advance Booking Required</label>
                  <select className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600">
                    <option>Same day booking allowed</option>
                    <option>24 hours</option>
                    <option>48 hours</option>
                    <option>3 days</option>
                    <option>1 week</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Season Availability</label>
                  <select className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600">
                    <option>Year-round</option>
                    <option>Seasonal (specify dates)</option>
                    <option>Weather dependent</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Pricing */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-gray-900 mb-6">Pricing</h2>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 mb-2">Pricing Type *</label>
                  <select className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600">
                    <option>Per Person</option>
                    <option>Per Group</option>
                    <option>Per Vehicle</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Adult Price *</label>
                  <div className="flex">
                    <span className="inline-flex items-center px-3 border border-r-0 border-gray-300 bg-gray-50 rounded-l-lg">$</span>
                    <input
                      type="number"
                      placeholder="150"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-r-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Child Price (if applicable)</label>
                  <div className="flex">
                    <span className="inline-flex items-center px-3 border border-r-0 border-gray-300 bg-gray-50 rounded-l-lg">$</span>
                    <input
                      type="number"
                      placeholder="100"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-r-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Group Discount (10+ people)</label>
                  <div className="flex">
                    <input
                      type="number"
                      placeholder="10"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                    <span className="inline-flex items-center px-3 border border-l-0 border-gray-300 bg-gray-50 rounded-r-lg">%</span>
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Commission Rate</label>
                  <div className="flex">
                    <input
                      type="number"
                      placeholder="15"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                    <span className="inline-flex items-center px-3 border border-l-0 border-gray-300 bg-gray-50 rounded-r-lg">%</span>
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Cancellation Policy</label>
                  <select className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600">
                    <option>Free cancellation up to 24h</option>
                    <option>Free cancellation up to 48h</option>
                    <option>50% refund if cancelled within 24h</option>
                    <option>No refund</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Safety & Requirements */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-gray-900 mb-6">Safety & Requirements</h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-gray-700 mb-2">Health & Safety Measures</label>
                  <textarea
                    placeholder="COVID protocols, safety equipment provided, emergency procedures..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600 min-h-20 resize-none"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Restrictions & Requirements</label>
                  <textarea
                    placeholder="Physical requirements, health conditions, swimming ability..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600 min-h-20 resize-none"
                  />
                </div>
              </div>
            </div>

            {/* Photos */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-gray-900 mb-6">Activity Photos & Media</h2>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-teal-600 cursor-pointer">
                <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-900 mb-2">Click to upload activity photos</p>
                <p className="text-gray-600">or drag and drop</p>
                <p className="text-gray-500 mt-2">PNG, JPG up to 10MB • Multiple files accepted</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-4 pt-6">
              <button className="flex items-center gap-2 px-8 py-3 bg-teal-600 text-white hover:bg-teal-700 rounded-lg">
                <Save className="w-5 h-5" />
                Save Activity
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
