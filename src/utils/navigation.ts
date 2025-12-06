export type Screen =
    | 'landing'
    | 'dashboard'
    | 'create-itinerary'
    | 'itinerary-builder'
    | 'my-itineraries'
    | 'supplier-database'
    | 'client-management'
    | 'quotation-builder'
    | 'accommodation-maintenance'
    | 'transport-maintenance'
    | 'activity-maintenance'
    | 'restaurant-maintenance'
    | 'wireframes';

export const screenToPath = (screen: Screen): string => {
    switch (screen) {
        case 'landing': return '/';
        case 'dashboard': return '/dashboard';
        case 'create-itinerary': return '/dashboard/create-itinerary';
        case 'itinerary-builder': return '/dashboard/itinerary-builder';
        case 'my-itineraries': return '/dashboard/itineraries';
        case 'supplier-database': return '/dashboard/suppliers';
        case 'client-management': return '/dashboard/clients';
        case 'quotation-builder': return '/dashboard/quotations';
        case 'accommodation-maintenance': return '/dashboard/suppliers/accommodation';
        case 'transport-maintenance': return '/dashboard/suppliers/transport';
        case 'activity-maintenance': return '/dashboard/suppliers/activities';
        case 'restaurant-maintenance': return '/dashboard/suppliers/restaurants';
        case 'wireframes': return '/wireframes';
        default: return '/dashboard';
    }
};
