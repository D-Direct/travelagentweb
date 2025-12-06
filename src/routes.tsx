import { createBrowserRouter, useNavigate } from 'react-router-dom';
import { DashboardLayout } from './layouts/DashboardLayout';
import { AuthLayout } from './layouts/AuthLayout';
import { LandingPage } from './components/LandingPage';
import { Dashboard } from './components/Dashboard';
import { Auth } from './components/Auth';
import { CreateItinerary } from './components/CreateItinerary';
import { MyItineraries } from './components/MyItineraries';
import { ClientManagement } from './components/ClientManagement';
import { QuotationBuilder } from './components/QuotationBuilder';
import { SupplierDatabase } from './components/SupplierDatabase';
import { AccommodationMaintenance } from './components/AccommodationMaintenance';
import { TransportMaintenance } from './components/TransportMaintenance';
import { ActivityMaintenance } from './components/ActivityMaintenance';
import { RestaurantMaintenance } from './components/RestaurantMaintenance';
import { Wireframes } from './components/Wireframes';
import { ItineraryBuilder } from './components/ItineraryBuilder';
import { ProtectedRoute } from './components/ProtectedRoute';




export const router = createBrowserRouter([
  {
    path: '/',
    element: <LandingPage />,
  },
  {
    path: '/auth',
    element: <AuthLayout />,
    children: [
      {
        path: 'login',
        element: <Auth />,
      },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: '/dashboard',
        element: <DashboardLayout />,
        children: [
          {
            index: true,
            element: <Dashboard />,
          },
          {
            path: 'create-itinerary',
            element: <CreateItinerary />,
          },
          {
            path: 'itinerary-builder',
            element: <ItineraryBuilder />,
          },
          {
            path: 'itineraries',
            element: <MyItineraries />,
          },
          {
            path: 'clients',
            element: <ClientManagement />,
          },
          {
            path: 'quotations',
            element: <QuotationBuilder />,
          },
          {
            path: 'suppliers',
            element: <SupplierDatabase />,
          },
          {
            path: 'suppliers/accommodation',
            element: <AccommodationMaintenance />,
          },
          {
            path: 'suppliers/transport',
            element: <TransportMaintenance />,
          },
          {
            path: 'suppliers/activities',
            element: <ActivityMaintenance />,
          },
          {
            path: 'suppliers/restaurants',
            element: <RestaurantMaintenance />,
          },
        ],
      },
    ],
  },
  {
    path: '/wireframes',
    element: <Wireframes />,
  },
]);
