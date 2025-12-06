import { 
  LayoutDashboard, 
  Sparkles, 
  FileText, 
  Users, 
  Receipt, 
  Database, 
  Building, 
  UserCircle, 
  CreditCard, 
  Download,
  ChevronDown,
  Hotel,
  Plane,
  MapPin,
  Utensils
} from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useState } from 'react';

export function Sidebar() {
  const [isSuppliersOpen, setIsSuppliersOpen] = useState(true);

  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard', end: true },
    { id: 'create', icon: Sparkles, label: 'Create Itinerary', path: '/dashboard/create-itinerary' },
    { id: 'itineraries', icon: FileText, label: 'My Itineraries', path: '/dashboard/itineraries' },
    { id: 'clients', icon: Users, label: 'Clients', path: '/dashboard/clients' },
    { id: 'quotations', icon: Receipt, label: 'Quotations', path: '/dashboard/quotations' },
    { id: 'suppliers', icon: Database, label: 'Supplier Database', path: '/dashboard/suppliers' },
  ];

  return (
    <div className="w-64 bg-gray-900 text-white h-screen flex flex-col flex-shrink-0">
      {/* Logo */}
      <div className="p-6 border-b border-gray-800">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-teal-600 rounded-lg flex items-center justify-center">
            <Sparkles className="w-5 h-5" />
          </div>
          <span className="text-white font-semibold">TravelCraft AI</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-6 space-y-1 overflow-y-auto">
        {menuItems.map((item) => (
          <NavLink
            key={item.id}
            to={item.path}
            end={item.end}
            className={({ isActive }) =>
              `w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                isActive
                  ? 'bg-teal-600 text-white'
                  : 'text-gray-300 hover:bg-gray-800 hover:text-white'
              }`
            }
          >
            <item.icon className="w-5 h-5" />
            <span>{item.label}</span>
          </NavLink>
        ))}

        {/* Supplier Database Submenu */}
        <div className="pl-3">
          <button 
            onClick={() => setIsSuppliersOpen(!isSuppliersOpen)}
            className="flex items-center gap-2 px-3 py-2 text-gray-500 w-full hover:text-gray-300 transition-colors"
          >
            <ChevronDown className={`w-4 h-4 transition-transform ${isSuppliersOpen ? '' : '-rotate-90'}`} />
            <span className="text-sm uppercase tracking-wider font-medium">Maintenance</span>
          </button>
          
          {isSuppliersOpen && (
            <div className="space-y-1 pl-6 mt-1">
              <NavLink 
                to="/dashboard/suppliers/accommodation"
                className={({ isActive }) =>
                  `w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-teal-600 text-white'
                      : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                  }`
                }
              >
                <Hotel className="w-4 h-4" />
                <span>Accommodations</span>
              </NavLink>
              <NavLink 
                to="/dashboard/suppliers/transport"
                className={({ isActive }) =>
                  `w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-teal-600 text-white'
                      : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                  }`
                }
              >
                <Plane className="w-4 h-4" />
                <span>Transport</span>
              </NavLink>
              <NavLink 
                to="/dashboard/suppliers/activities"
                className={({ isActive }) =>
                  `w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-teal-600 text-white'
                      : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                  }`
                }
              >
                <MapPin className="w-4 h-4" />
                <span>Activities</span>
              </NavLink>
              <NavLink 
                to="/dashboard/suppliers/restaurants"
                className={({ isActive }) =>
                  `w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-teal-600 text-white'
                      : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                  }`
                }
              >
                <Utensils className="w-4 h-4" />
                <span>Restaurants</span>
              </NavLink>
            </div>
          )}
        </div>

        <div className="pt-4 border-t border-gray-800 mt-4 space-y-1">
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-300 hover:bg-gray-800 hover:text-white transition-colors">
            <Building className="w-5 h-5" />
            <span>Company Profile</span>
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-300 hover:bg-gray-800 hover:text-white transition-colors">
            <UserCircle className="w-5 h-5" />
            <span>Team & Users</span>
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-300 hover:bg-gray-800 hover:text-white transition-colors">
            <CreditCard className="w-5 h-5" />
            <span>Subscription</span>
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-300 hover:bg-gray-800 hover:text-white transition-colors">
            <Download className="w-5 h-5" />
            <span>Downloads</span>
          </button>
        </div>
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center">
            <span>JD</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white truncate">John Doe</p>
            <p className="text-gray-400 text-sm">Pro Plan</p>
          </div>
        </div>
      </div>
    </div>
  );
}