export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[]

export interface Database {
    public: {
        Tables: {
            clients: {
                Row: {
                    id: string
                    created_at: string
                    name: string
                    email: string | null
                    phone: string | null
                    location: string | null
                    preferences: string[] | null
                    status: string | null
                    total_bookings: number | null
                    total_revenue: number | null
                    last_booking_date: string | null
                    upcoming_trip_destination: string | null
                    user_id: string | null
                }
                Insert: {
                    id?: string
                    created_at?: string
                    name: string
                    email?: string | null
                    phone?: string | null
                    location?: string | null
                    preferences?: string[] | null
                    status?: string | null
                    total_bookings?: number | null
                    total_revenue?: number | null
                    last_booking_date?: string | null
                    upcoming_trip_destination?: string | null
                    user_id?: string | null
                }
                Update: {
                    id?: string
                    created_at?: string
                    name?: string
                    email?: string | null
                    phone?: string | null
                    location?: string | null
                    preferences?: string[] | null
                    status?: string | null
                    total_bookings?: number | null
                    total_revenue?: number | null
                    last_booking_date?: string | null
                    upcoming_trip_destination?: string | null
                    user_id?: string | null
                }
            }
            accommodations: {
                Row: {
                    id: string
                    created_at: string
                    updated_at: string
                    name: string
                    type: string | null
                    rating: number | null
                    address: string | null
                    city: string | null
                    state: string | null
                    country: string | null
                    description: string | null
                    contact_name: string | null
                    phone: string | null
                    email: string | null
                    website: string | null
                    amenities: Json | null
                    rooms: Json | null
                    contract_status: boolean | null
                    commission_rate: number | null
                    contract_start: string | null
                    contract_end: string | null
                    payment_terms: string | null
                    images: Json | null
                    user_id: string | null
                }
                Insert: {
                    id?: string
                    created_at?: string
                    updated_at?: string
                    name: string
                    type?: string | null
                    rating?: number | null
                    address?: string | null
                    city?: string | null
                    state?: string | null
                    country?: string | null
                    description?: string | null
                    contact_name?: string | null
                    phone?: string | null
                    email?: string | null
                    website?: string | null
                    amenities?: Json | null
                    rooms?: Json | null
                    contract_status?: boolean | null
                    commission_rate?: number | null
                    contract_start?: string | null
                    contract_end?: string | null
                    payment_terms?: string | null
                    images?: Json | null
                    user_id?: string | null
                }
                Update: {
                    id?: string
                    created_at?: string
                    updated_at?: string
                    name?: string
                    type?: string | null
                    rating?: number | null
                    address?: string | null
                    city?: string | null
                    state?: string | null
                    country?: string | null
                    description?: string | null
                    contact_name?: string | null
                    phone?: string | null
                    email?: string | null
                    website?: string | null
                    amenities?: Json | null
                    rooms?: Json | null
                    contract_status?: boolean | null
                    commission_rate?: number | null
                    contract_start?: string | null
                    contract_end?: string | null
                    payment_terms?: string | null
                    images?: Json | null
                    user_id?: string | null
                }
            }
            transport_providers: {
                Row: {
                    id: string
                    created_at: string
                    updated_at: string
                    name: string
                    service_type: string | null
                    operating_area: string | null
                    description: string | null
                    contact_name: string | null
                    phone: string | null
                    whatsapp: string | null
                    email: string | null
                    emergency_contact: string | null
                    website: string | null
                    fleet: Json | null
                    pricing_model: string | null
                    base_rate: number | null
                    routes: Json | null
                    additional_charges: string | null
                    drivers: Json | null
                    service_details: Json | null
                    user_id: string | null
                }
                Insert: {
                    id?: string
                    created_at?: string
                    updated_at?: string
                    name: string
                    service_type?: string | null
                    operating_area?: string | null
                    description?: string | null
                    contact_name?: string | null
                    phone?: string | null
                    whatsapp?: string | null
                    email?: string | null
                    emergency_contact?: string | null
                    website?: string | null
                    fleet?: Json | null
                    pricing_model?: string | null
                    base_rate?: number | null
                    routes?: Json | null
                    additional_charges?: string | null
                    drivers?: Json | null
                    service_details?: Json | null
                    user_id?: string | null
                }
                Update: {
                    id?: string
                    created_at?: string
                    updated_at?: string
                    name?: string
                    service_type?: string | null
                    operating_area?: string | null
                    description?: string | null
                    contact_name?: string | null
                    phone?: string | null
                    whatsapp?: string | null
                    email?: string | null
                    emergency_contact?: string | null
                    website?: string | null
                    fleet?: Json | null
                    pricing_model?: string | null
                    base_rate?: number | null
                    routes?: Json | null
                    additional_charges?: string | null
                    drivers?: Json | null
                    service_details?: Json | null
                    user_id?: string | null
                }
            }
            activities: {
                Row: {
                    id: string
                    created_at: string
                    updated_at: string
                    name: string
                    category: string | null
                    location: string | null
                    short_description: string | null
                    full_description: string | null
                    provider_name: string | null
                    contact_name: string | null
                    phone: string | null
                    email: string | null
                    website: string | null
                    license_number: string | null
                    duration: Json | null
                    difficulty: string | null
                    min_participants: number | null
                    max_participants: number | null
                    min_age: number | null
                    max_age: number | null
                    included: string | null
                    what_to_bring: string | null
                    important_info: Json | null
                    operating_days: Json | null
                    time_slots: Json | null
                    seasonality: string | null
                    pricing: Json | null
                    cancellation_policy: string | null
                    safety_info: string | null
                    images: Json | null
                    user_id: string | null
                }
                Insert: {
                    id?: string
                    created_at?: string
                    updated_at?: string
                    name: string
                    category?: string | null
                    location?: string | null
                    short_description?: string | null
                    full_description?: string | null
                    provider_name?: string | null
                    contact_name?: string | null
                    phone?: string | null
                    email?: string | null
                    website?: string | null
                    license_number?: string | null
                    duration?: Json | null
                    difficulty?: string | null
                    min_participants?: number | null
                    max_participants?: number | null
                    min_age?: number | null
                    max_age?: number | null
                    included?: string | null
                    what_to_bring?: string | null
                    important_info?: Json | null
                    operating_days?: Json | null
                    time_slots?: Json | null
                    seasonality?: string | null
                    pricing?: Json | null
                    cancellation_policy?: string | null
                    safety_info?: string | null
                    images?: Json | null
                    user_id?: string | null
                }
                Update: {
                    id?: string
                    created_at?: string
                    updated_at?: string
                    name?: string
                    category?: string | null
                    location?: string | null
                    short_description?: string | null
                    full_description?: string | null
                    provider_name?: string | null
                    contact_name?: string | null
                    phone?: string | null
                    email?: string | null
                    website?: string | null
                    license_number?: string | null
                    duration?: Json | null
                    difficulty?: string | null
                    min_participants?: number | null
                    max_participants?: number | null
                    min_age?: number | null
                    max_age?: number | null
                    included?: string | null
                    what_to_bring?: string | null
                    important_info?: Json | null
                    operating_days?: Json | null
                    time_slots?: Json | null
                    seasonality?: string | null
                    pricing?: Json | null
                    cancellation_policy?: string | null
                    safety_info?: string | null
                    images?: Json | null
                    user_id?: string | null
                }
            }
            restaurants: {
                Row: {
                    id: string
                    created_at: string
                    updated_at: string
                    name: string
                    dining_type: string | null
                    price_range: string | null
                    cuisine_types: Json | null
                    address: string | null
                    city: string | null
                    state: string | null
                    country: string | null
                    description: string | null
                    contact_name: string | null
                    phone: string | null
                    reservation_number: string | null
                    email: string | null
                    website: string | null
                    social_media: string | null
                    opening_hours: Json | null
                    meal_hours: Json | null
                    capacity: number | null
                    private_rooms: number | null
                    seating_options: Json | null
                    features: Json | null
                    avg_cost_per_person: number | null
                    group_commission_rate: number | null
                    packages: Json | null
                    dress_code: string | null
                    rating: number | null
                    external_rating: number | null
                    notes: string | null
                    images: Json | null
                    user_id: string | null
                }
                Insert: {
                    id?: string
                    created_at?: string
                    updated_at?: string
                    name: string
                    dining_type?: string | null
                    price_range?: string | null
                    cuisine_types?: Json | null
                    address?: string | null
                    city?: string | null
                    state?: string | null
                    country?: string | null
                    description?: string | null
                    contact_name?: string | null
                    phone?: string | null
                    reservation_number?: string | null
                    email?: string | null
                    website?: string | null
                    social_media?: string | null
                    opening_hours?: Json | null
                    meal_hours?: Json | null
                    capacity?: number | null
                    private_rooms?: number | null
                    seating_options?: Json | null
                    features?: Json | null
                    avg_cost_per_person?: number | null
                    group_commission_rate?: number | null
                    packages?: Json | null
                    dress_code?: string | null
                    rating?: number | null
                    external_rating?: number | null
                    notes?: string | null
                    images?: Json | null
                    user_id?: string | null
                }
                Update: {
                    id?: string
                    created_at?: string
                    updated_at?: string
                    name?: string
                    dining_type?: string | null
                    price_range?: string | null
                    cuisine_types?: Json | null
                    address?: string | null
                    city?: string | null
                    state?: string | null
                    country?: string | null
                    description?: string | null
                    contact_name?: string | null
                    phone?: string | null
                    reservation_number?: string | null
                    email?: string | null
                    website?: string | null
                    social_media?: string | null
                    opening_hours?: Json | null
                    meal_hours?: Json | null
                    capacity?: number | null
                    private_rooms?: number | null
                    seating_options?: Json | null
                    features?: Json | null
                    avg_cost_per_person?: number | null
                    group_commission_rate?: number | null
                    packages?: Json | null
                    dress_code?: string | null
                    rating?: number | null
                    external_rating?: number | null
                    notes?: string | null
                    images?: Json | null
                    user_id?: string | null
                }
            }
            itineraries: {
                Row: {
                    id: string
                    created_at: string
                    updated_at: string
                    title: string
                    client_id: string | null
                    destination: string | null
                    start_date: string | null
                    end_date: string | null
                    days: number | null
                    status: string | null
                    total_value: number | null
                    currency: string | null
                    ai_generated: boolean | null
                    user_id: string | null
                }
                Insert: {
                    id?: string
                    created_at?: string
                    updated_at?: string
                    title: string
                    client_id?: string | null
                    destination?: string | null
                    start_date?: string | null
                    end_date?: string | null
                    days?: number | null
                    status?: string | null
                    total_value?: number | null
                    currency?: string | null
                    ai_generated?: boolean | null
                    user_id?: string | null
                }
                Update: {
                    id?: string
                    created_at?: string
                    updated_at?: string
                    title?: string
                    client_id?: string | null
                    destination?: string | null
                    start_date?: string | null
                    end_date?: string | null
                    days?: number | null
                    status?: string | null
                    total_value?: number | null
                    currency?: string | null
                    ai_generated?: boolean | null
                    user_id?: string | null
                }
            }
            itinerary_items: {
                Row: {
                    id: string
                    created_at: string
                    itinerary_id: string | null
                    day_number: number
                    time: string | null
                    type: string
                    title: string
                    description: string | null
                    cost: number | null
                    accommodation_id: string | null
                    transport_provider_id: string | null
                    activity_id: string | null
                    restaurant_id: string | null
                    status: string | null
                    metadata: Json | null
                }
                Insert: {
                    id?: string
                    created_at?: string
                    itinerary_id?: string | null
                    day_number: number
                    time?: string | null
                    type: string
                    title: string
                    description?: string | null
                    cost?: number | null
                    accommodation_id?: string | null
                    transport_provider_id?: string | null
                    activity_id?: string | null
                    restaurant_id?: string | null
                    status?: string | null
                    metadata?: Json | null
                }
                Update: {
                    id?: string
                    created_at?: string
                    itinerary_id?: string | null
                    day_number?: number
                    time?: string | null
                    type?: string
                    title?: string
                    description?: string | null
                    cost?: number | null
                    accommodation_id?: string | null
                    transport_provider_id?: string | null
                    activity_id?: string | null
                    restaurant_id?: string | null
                    status?: string | null
                    metadata?: Json | null
                }
            }
            quotations: {
                Row: {
                    id: string
                    created_at: string
                    updated_at: string
                    title: string
                    quote_number: string | null
                    client_id: string | null
                    itinerary_id: string | null
                    valid_until: string | null
                    items: Json | null
                    tax_rate: number
                    service_fee: number
                    terms: string | null
                    status: 'draft' | 'sent' | 'accepted' | 'rejected'
                    total_amount: number
                    total_cost: number
                    total_profit: number
                    margin: number
                    user_id: string | null
                }
                Insert: {
                    id?: string
                    created_at?: string
                    updated_at?: string
                    title: string
                    quote_number?: string | null
                    client_id?: string | null
                    itinerary_id?: string | null
                    valid_until?: string | null
                    items?: Json | null
                    tax_rate?: number
                    service_fee?: number
                    terms?: string | null
                    status?: 'draft' | 'sent' | 'accepted' | 'rejected'
                    total_amount?: number
                    total_cost?: number
                    total_profit?: number
                    margin?: number
                    user_id?: string | null
                }
                Update: {
                    id?: string
                    created_at?: string
                    updated_at?: string
                    title?: string
                    quote_number?: string | null
                    client_id?: string | null
                    itinerary_id?: string | null
                    valid_until?: string | null
                    items?: Json | null
                    tax_rate?: number
                    service_fee?: number
                    terms?: string | null
                    status?: 'draft' | 'sent' | 'accepted' | 'rejected'
                    total_amount?: number
                    total_cost?: number
                    total_profit?: number
                    margin?: number
                    user_id?: string | null
                }
            }
        }
    }
}
