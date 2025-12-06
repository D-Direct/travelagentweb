import { ArrowLeft, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function Wireframes() {
  const navigate = useNavigate();
  const wireframes = [
    {
      id: 'landing',
      name: '1. Landing Page',
      description: 'Marketing homepage with pricing tiers',
      path: '/'
    },
    {
      id: 'dashboard',
      name: '2. Dashboard',
      description: 'Main hub with stats, AI quota, upcoming trips',
      path: '/dashboard'
    },
    {
      id: 'create-itinerary',
      name: '3. Create Itinerary',
      description: 'Choose method: AI Wizard, Template, or Manual',
      path: '/dashboard/create-itinerary'
    },
    {
      id: 'itinerary-builder',
      name: '4. Itinerary Builder',
      description: 'Day-by-day timeline editor with cost calculator',
      path: '/dashboard/itinerary-builder'
    },
    {
      id: 'my-itineraries',
      name: '5. My Itineraries',
      description: 'Grid view of all itineraries with status filters',
      path: '/dashboard/itineraries'
    },
    {
      id: 'supplier-database',
      name: '6. Supplier Database',
      description: 'List view of accommodations, transport, etc.',
      path: '/dashboard/suppliers'
    },
    {
      id: 'accommodation-maintenance',
      name: '7. Accommodation Form',
      description: 'Add/edit accommodation with room types & pricing',
      path: '/dashboard/suppliers/accommodation'
    },
    {
      id: 'transport-maintenance',
      name: '8. Transport Form',
      description: 'Add/edit transport operator with fleet details',
      path: '/dashboard/suppliers/transport'
    },
    {
      id: 'activity-maintenance',
      name: '9. Activity Form',
      description: 'Add/edit activities with scheduling & pricing',
      path: '/dashboard/suppliers/activities'
    },
    {
      id: 'restaurant-maintenance',
      name: '10. Restaurant Form',
      description: 'Add/edit restaurant with menu & operating hours',
      path: '/dashboard/suppliers/restaurants'
    },
    {
      id: 'client-management',
      name: '11. Client CRM',
      description: 'Client cards with travel history & preferences',
      path: '/dashboard/clients'
    },
    {
      id: 'quotation-builder',
      name: '12. Quotation Builder',
      description: 'Line items, pricing, margins, and payment options',
      path: '/dashboard/quotations'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-8 py-6">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => navigate('/')}
              className="p-2 hover:bg-gray-100 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-gray-900">TravelCraft AI - Wireframes & Screen Flow</h1>
              <p className="text-gray-600">Complete application structure and navigation flow</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 py-8">
        {/* Site Architecture */}
        <div className="bg-white rounded-xl border border-gray-200 p-8 mb-8">
          <h2 className="text-2xl text-gray-900 mb-6">Site Architecture</h2>
          
          <div className="space-y-6">
            {/* Main Navigation */}
            <div>
              <h3 className="text-gray-900 mb-4">Main Navigation (Left Sidebar)</h3>
              <div className="pl-6 border-l-2 border-teal-600 space-y-2">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-teal-600 rounded-full mt-2"></div>
                  <div>
                    <p className="text-gray-900">Dashboard</p>
                    <p className="text-gray-600">Overview, AI quota, stats, quick actions</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-teal-600 rounded-full mt-2"></div>
                  <div>
                    <p className="text-gray-900">Create Itinerary</p>
                    <p className="text-gray-600">AI Wizard | Manual Builder | Templates</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-teal-600 rounded-full mt-2"></div>
                  <div>
                    <p className="text-gray-900">My Itineraries</p>
                    <p className="text-gray-600">Draft | Sent | Archived | Templates</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-teal-600 rounded-full mt-2"></div>
                  <div>
                    <p className="text-gray-900">Clients (CRM)</p>
                    <p className="text-gray-600">Client management and travel history</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-teal-600 rounded-full mt-2"></div>
                  <div>
                    <p className="text-gray-900">Quotations & Invoicing</p>
                    <p className="text-gray-600">Create quotes with pricing and margins</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-teal-600 rounded-full mt-2"></div>
                  <div>
                    <p className="text-gray-900">Supplier Database</p>
                    <div className="pl-6 mt-2 space-y-1">
                      <p className="text-gray-600">├── Accommodations</p>
                      <p className="text-gray-600">├── Transport Operators</p>
                      <p className="text-gray-600">├── Guides & Activities</p>
                      <p className="text-gray-600">└── Restaurants</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Secondary Navigation */}
            <div>
              <h3 className="text-gray-900 mb-4">Secondary Navigation</h3>
              <div className="pl-6 border-l-2 border-gray-400 space-y-2">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-gray-400 rounded-full mt-2"></div>
                  <p className="text-gray-600">Company Profile & Branding</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-gray-400 rounded-full mt-2"></div>
                  <p className="text-gray-600">Team & Users</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-gray-400 rounded-full mt-2"></div>
                  <p className="text-gray-600">Subscription & Billing</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-gray-400 rounded-full mt-2"></div>
                  <p className="text-gray-600">Downloads</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Screen Wireframes */}
        <div className="mb-8">
          <h2 className="text-2xl text-gray-900 mb-6">Screen Wireframes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {wireframes.map((wireframe) => (
              <button
                key={wireframe.id}
                onClick={() => navigate(wireframe.path)}
                className="bg-white rounded-xl border-2 border-gray-200 p-6 hover:border-teal-600 hover:shadow-lg transition-all text-left group"
              >
                <div className="aspect-video bg-gray-100 rounded-lg mb-4 flex items-center justify-center overflow-hidden">
                  <WireframePreview screenId={wireframe.id} />
                </div>
                <h3 className="text-gray-900 mb-2 group-hover:text-teal-600">{wireframe.name}</h3>
                <p className="text-gray-600">{wireframe.description}</p>
              </button>
            ))}
          </div>
        </div>

        {/* User Flow */}
        <div className="bg-white rounded-xl border border-gray-200 p-8 mb-8">
          <h2 className="text-2xl text-gray-900 mb-6">Primary User Flows</h2>
          
          <div className="space-y-8">
            {/* Flow 1: Create AI Itinerary */}
            <div>
              <h3 className="text-gray-900 mb-4">1. Create AI-Powered Itinerary</h3>
              <div className="flex items-center gap-3 overflow-x-auto pb-4">
                <FlowBox>Dashboard</FlowBox>
                <FlowArrow />
                <FlowBox>Create Itinerary</FlowBox>
                <FlowArrow />
                <FlowBox highlight>AI Wizard Form</FlowBox>
                <FlowArrow />
                <FlowBox>Itinerary Builder</FlowBox>
                <FlowArrow />
                <FlowBox>Save/Export/Share</FlowBox>
              </div>
            </div>

            {/* Flow 2: Build Manual Itinerary */}
            <div>
              <h3 className="text-gray-900 mb-4">2. Build Manual Itinerary</h3>
              <div className="flex items-center gap-3 overflow-x-auto pb-4">
                <FlowBox>Dashboard</FlowBox>
                <FlowArrow />
                <FlowBox>Create Itinerary</FlowBox>
                <FlowArrow />
                <FlowBox highlight>Manual Builder</FlowBox>
                <FlowArrow />
                <FlowBox>Itinerary Builder</FlowBox>
                <FlowArrow />
                <FlowBox>Add Activities</FlowBox>
                <FlowArrow />
                <FlowBox>Save/Export</FlowBox>
              </div>
            </div>

            {/* Flow 3: Create Quotation */}
            <div>
              <h3 className="text-gray-900 mb-4">3. Create & Send Quotation</h3>
              <div className="flex items-center gap-3 overflow-x-auto pb-4">
                <FlowBox>My Itineraries</FlowBox>
                <FlowArrow />
                <FlowBox>Select Itinerary</FlowBox>
                <FlowArrow />
                <FlowBox highlight>Quotation Builder</FlowBox>
                <FlowArrow />
                <FlowBox>Add Pricing</FlowBox>
                <FlowArrow />
                <FlowBox>Send to Client</FlowBox>
              </div>
            </div>

            {/* Flow 4: Manage Suppliers */}
            <div>
              <h3 className="text-gray-900 mb-4">4. Add Supplier to Database</h3>
              <div className="flex items-center gap-3 overflow-x-auto pb-4">
                <FlowBox>Supplier Database</FlowBox>
                <FlowArrow />
                <FlowBox>Select Category</FlowBox>
                <FlowArrow />
                <FlowBox highlight>Maintenance Form</FlowBox>
                <FlowArrow />
                <FlowBox>Enter Details</FlowBox>
                <FlowArrow />
                <FlowBox>Save Supplier</FlowBox>
              </div>
            </div>

            {/* Flow 5: Client Management */}
            <div>
              <h3 className="text-gray-900 mb-4">5. Manage Client & Create Trip</h3>
              <div className="flex items-center gap-3 overflow-x-auto pb-4">
                <FlowBox>Client CRM</FlowBox>
                <FlowArrow />
                <FlowBox>View Client</FlowBox>
                <FlowArrow />
                <FlowBox highlight>New Itinerary</FlowBox>
                <FlowArrow />
                <FlowBox>Build Trip</FlowBox>
                <FlowArrow />
                <FlowBox>Send Quote</FlowBox>
              </div>
            </div>
          </div>
        </div>

        {/* Key Features */}
        <div className="bg-white rounded-xl border border-gray-200 p-8">
          <h2 className="text-2xl text-gray-900 mb-6">Key Features Summary</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-gray-900 mb-3">Core Functionality</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-teal-600 mt-1">✓</span>
                  <span>AI-powered itinerary generation from text prompts</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal-600 mt-1">✓</span>
                  <span>Manual day-by-day itinerary builder with drag & drop</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal-600 mt-1">✓</span>
                  <span>Template gallery with pre-built destination packages</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal-600 mt-1">✓</span>
                  <span>Real-time cost calculator with profit margins</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal-600 mt-1">✓</span>
                  <span>Branded PDF export with multiple themes</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal-600 mt-1">✓</span>
                  <span>Client portal with shareable links</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-gray-900 mb-3">Business Tools</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-teal-600 mt-1">✓</span>
                  <span>Quotation builder with online payment integration</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal-600 mt-1">✓</span>
                  <span>Client CRM with travel preferences & history</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal-600 mt-1">✓</span>
                  <span>Supplier database (accommodations, transport, activities, restaurants)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal-600 mt-1">✓</span>
                  <span>AI quota system for monetization</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal-600 mt-1">✓</span>
                  <span>Team management & multi-agent support</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal-600 mt-1">✓</span>
                  <span>Analytics dashboard with revenue tracking</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper Components
function FlowBox({ children, highlight }: { children: React.ReactNode; highlight?: boolean }) {
  return (
    <div className={`px-4 py-3 rounded-lg border-2 whitespace-nowrap flex-shrink-0 ${
      highlight 
        ? 'bg-teal-50 border-teal-600 text-teal-900' 
        : 'bg-gray-50 border-gray-300 text-gray-700'
    }`}>
      {children}
    </div>
  );
}

function FlowArrow() {
  return (
    <div className="flex-shrink-0 text-gray-400">
      →
    </div>
  );
}

function WireframePreview({ screenId }: { screenId: string }) {
  const wireframeLayouts: Record<string, React.ReactNode> = {
    landing: (
      <div className="w-full h-full bg-gradient-to-b from-teal-100 to-white p-2">
        <div className="h-4 bg-white rounded mb-2"></div>
        <div className="h-12 bg-teal-200 rounded mb-2"></div>
        <div className="grid grid-cols-3 gap-1 mb-2">
          <div className="h-8 bg-gray-200 rounded"></div>
          <div className="h-8 bg-gray-200 rounded"></div>
          <div className="h-8 bg-gray-200 rounded"></div>
        </div>
        <div className="grid grid-cols-3 gap-1">
          <div className="h-10 bg-white rounded border-2 border-gray-300"></div>
          <div className="h-10 bg-teal-500 rounded"></div>
          <div className="h-10 bg-white rounded border-2 border-gray-300"></div>
        </div>
      </div>
    ),
    dashboard: (
      <div className="w-full h-full flex">
        <div className="w-8 bg-gray-800"></div>
        <div className="flex-1 p-2 bg-gray-50">
          <div className="h-3 bg-teal-400 rounded mb-2"></div>
          <div className="grid grid-cols-4 gap-1 mb-2">
            <div className="h-6 bg-white rounded"></div>
            <div className="h-6 bg-white rounded"></div>
            <div className="h-6 bg-white rounded"></div>
            <div className="h-6 bg-white rounded"></div>
          </div>
          <div className="h-12 bg-white rounded"></div>
        </div>
      </div>
    ),
    'create-itinerary': (
      <div className="w-full h-full flex">
        <div className="w-8 bg-gray-800"></div>
        <div className="flex-1 p-2 bg-gray-50">
          <div className="grid grid-cols-3 gap-1">
            <div className="h-16 bg-gradient-to-br from-teal-400 to-teal-500 rounded"></div>
            <div className="h-16 bg-gradient-to-br from-purple-400 to-purple-500 rounded"></div>
            <div className="h-16 bg-gradient-to-br from-blue-400 to-blue-500 rounded"></div>
          </div>
        </div>
      </div>
    ),
    'itinerary-builder': (
      <div className="w-full h-full flex">
        <div className="w-8 bg-gray-800"></div>
        <div className="w-6 bg-white p-1">
          <div className="h-2 bg-teal-400 rounded mb-1"></div>
          <div className="h-2 bg-gray-200 rounded mb-1"></div>
          <div className="h-2 bg-gray-200 rounded"></div>
        </div>
        <div className="flex-1 p-2 bg-gray-50">
          <div className="space-y-1">
            <div className="h-3 bg-white rounded flex gap-1 p-0.5">
              <div className="w-2 bg-blue-400 rounded"></div>
              <div className="flex-1 bg-gray-100"></div>
            </div>
            <div className="h-3 bg-white rounded flex gap-1 p-0.5">
              <div className="w-2 bg-purple-400 rounded"></div>
              <div className="flex-1 bg-gray-100"></div>
            </div>
            <div className="h-3 bg-white rounded flex gap-1 p-0.5">
              <div className="w-2 bg-green-400 rounded"></div>
              <div className="flex-1 bg-gray-100"></div>
            </div>
          </div>
        </div>
        <div className="w-10 bg-white p-1">
          <div className="h-4 bg-gray-200 rounded mb-1"></div>
          <div className="h-2 bg-green-400 rounded"></div>
        </div>
      </div>
    ),
    'my-itineraries': (
      <div className="w-full h-full flex">
        <div className="w-8 bg-gray-800"></div>
        <div className="flex-1 p-2 bg-gray-50">
          <div className="grid grid-cols-2 gap-1">
            <div className="h-8 bg-white rounded p-1">
              <div className="h-1 bg-gray-300 rounded mb-1"></div>
              <div className="h-1 bg-gray-200 rounded"></div>
            </div>
            <div className="h-8 bg-white rounded p-1">
              <div className="h-1 bg-gray-300 rounded mb-1"></div>
              <div className="h-1 bg-gray-200 rounded"></div>
            </div>
            <div className="h-8 bg-white rounded p-1">
              <div className="h-1 bg-gray-300 rounded mb-1"></div>
              <div className="h-1 bg-gray-200 rounded"></div>
            </div>
            <div className="h-8 bg-white rounded p-1">
              <div className="h-1 bg-gray-300 rounded mb-1"></div>
              <div className="h-1 bg-gray-200 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    ),
    'supplier-database': (
      <div className="w-full h-full flex">
        <div className="w-8 bg-gray-800"></div>
        <div className="flex-1 p-2 bg-gray-50">
          <div className="space-y-1">
            <div className="h-5 bg-white rounded flex gap-1 p-1">
              <div className="w-4 bg-teal-200 rounded"></div>
              <div className="flex-1 space-y-0.5">
                <div className="h-1 bg-gray-300 rounded"></div>
                <div className="h-1 bg-gray-200 rounded"></div>
              </div>
            </div>
            <div className="h-5 bg-white rounded flex gap-1 p-1">
              <div className="w-4 bg-teal-200 rounded"></div>
              <div className="flex-1 space-y-0.5">
                <div className="h-1 bg-gray-300 rounded"></div>
                <div className="h-1 bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    'accommodation-maintenance': (
      <div className="w-full h-full flex">
        <div className="w-8 bg-gray-800"></div>
        <div className="flex-1 p-2 bg-gray-50">
          <div className="space-y-1">
            <div className="grid grid-cols-2 gap-1">
              <div className="h-2 bg-white rounded"></div>
              <div className="h-2 bg-white rounded"></div>
            </div>
            <div className="h-2 bg-white rounded"></div>
            <div className="grid grid-cols-3 gap-1">
              <div className="h-3 bg-white rounded"></div>
              <div className="h-3 bg-white rounded"></div>
              <div className="h-3 bg-white rounded"></div>
            </div>
          </div>
        </div>
      </div>
    ),
    'transport-maintenance': (
      <div className="w-full h-full flex">
        <div className="w-8 bg-gray-800"></div>
        <div className="flex-1 p-2 bg-gray-50">
          <div className="space-y-1">
            <div className="grid grid-cols-2 gap-1">
              <div className="h-2 bg-white rounded"></div>
              <div className="h-2 bg-white rounded"></div>
            </div>
            <div className="h-4 bg-white rounded border border-gray-300"></div>
          </div>
        </div>
      </div>
    ),
    'activity-maintenance': (
      <div className="w-full h-full flex">
        <div className="w-8 bg-gray-800"></div>
        <div className="flex-1 p-2 bg-gray-50">
          <div className="space-y-1">
            <div className="h-2 bg-white rounded"></div>
            <div className="h-3 bg-white rounded"></div>
            <div className="grid grid-cols-2 gap-1">
              <div className="h-2 bg-white rounded"></div>
              <div className="h-2 bg-white rounded"></div>
            </div>
          </div>
        </div>
      </div>
    ),
    'restaurant-maintenance': (
      <div className="w-full h-full flex">
        <div className="w-8 bg-gray-800"></div>
        <div className="flex-1 p-2 bg-gray-50">
          <div className="space-y-1">
            <div className="h-2 bg-white rounded"></div>
            <div className="grid grid-cols-4 gap-0.5">
              <div className="h-1 bg-gray-200 rounded"></div>
              <div className="h-1 bg-gray-200 rounded"></div>
              <div className="h-1 bg-gray-200 rounded"></div>
              <div className="h-1 bg-gray-200 rounded"></div>
            </div>
            <div className="h-3 bg-white rounded"></div>
          </div>
        </div>
      </div>
    ),
    'client-management': (
      <div className="w-full h-full flex">
        <div className="w-8 bg-gray-800"></div>
        <div className="flex-1 p-2 bg-gray-50">
          <div className="grid grid-cols-2 gap-1">
            <div className="h-8 bg-white rounded flex gap-1 p-1">
              <div className="w-3 bg-teal-200 rounded-full"></div>
              <div className="flex-1 space-y-0.5">
                <div className="h-1 bg-gray-300 rounded"></div>
                <div className="h-1 bg-gray-200 rounded"></div>
              </div>
            </div>
            <div className="h-8 bg-white rounded flex gap-1 p-1">
              <div className="w-3 bg-teal-200 rounded-full"></div>
              <div className="flex-1 space-y-0.5">
                <div className="h-1 bg-gray-300 rounded"></div>
                <div className="h-1 bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    'quotation-builder': (
      <div className="w-full h-full flex">
        <div className="w-8 bg-gray-800"></div>
        <div className="flex-1 p-2 bg-gray-50 flex gap-1">
          <div className="flex-1 space-y-1">
            <div className="h-2 bg-white rounded"></div>
            <div className="h-4 bg-white rounded"></div>
            <div className="h-2 bg-white rounded"></div>
          </div>
          <div className="w-8 space-y-1">
            <div className="h-3 bg-white rounded"></div>
            <div className="h-4 bg-green-100 rounded"></div>
            <div className="h-2 bg-teal-400 rounded"></div>
          </div>
        </div>
      </div>
    )
  };

  return wireframeLayouts[screenId] || (
    <div className="w-full h-full bg-gray-100 flex items-center justify-center text-gray-400">
      Wireframe
    </div>
  );
}
