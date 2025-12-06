-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Clients Table
CREATE TABLE IF NOT EXISTS clients (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    name TEXT NOT NULL,
    email TEXT,
    phone TEXT,
    location TEXT,
    preferences TEXT[], -- Array of strings
    status TEXT DEFAULT 'Active', -- 'Active', 'New', 'Archived'
    total_bookings INTEGER DEFAULT 0,
    total_revenue NUMERIC DEFAULT 0,
    last_booking_date TIMESTAMP WITH TIME ZONE,
    upcoming_trip_destination TEXT,
    user_id UUID REFERENCES auth.users(id)
);

-- Accommodations Table
CREATE TABLE IF NOT EXISTS accommodations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    name TEXT NOT NULL,
    type TEXT, -- 'Luxury Resort', 'Beach Hotel', etc.
    rating NUMERIC, -- 1-5 stars
    address TEXT,
    city TEXT,
    state TEXT,
    country TEXT,
    description TEXT,
    contact_name TEXT,
    phone TEXT,
    email TEXT,
    website TEXT,
    amenities JSONB, -- Array of amenity IDs/labels
    rooms JSONB, -- Array of { name, max_occupancy, description, rates: { low, high, peak } }
    contract_status BOOLEAN DEFAULT false,
    commission_rate NUMERIC,
    contract_start DATE,
    contract_end DATE,
    payment_terms TEXT,
    images JSONB, -- Array of image URLs
    user_id UUID REFERENCES auth.users(id)
);

-- Transport Providers Table
CREATE TABLE IF NOT EXISTS transport_providers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    name TEXT NOT NULL,
    service_type TEXT, -- 'Private Car', 'Airport Transfer', etc.
    operating_area TEXT,
    description TEXT,
    contact_name TEXT,
    phone TEXT,
    whatsapp TEXT,
    email TEXT,
    emergency_contact TEXT,
    website TEXT,
    fleet JSONB, -- Array of { type, make_model, max_passengers, max_luggage, features, photo_url }
    pricing_model TEXT, -- 'Per Transfer', 'Per Hour', etc.
    base_rate NUMERIC,
    routes JSONB, -- Array of { route, price }
    additional_charges TEXT,
    drivers JSONB, -- Array of { name, phone, license, status }
    service_details JSONB, -- { 24_7, meet_greet, advance_booking, cancellation_policy, notes }
    user_id UUID REFERENCES auth.users(id)
);

-- Activities Table
CREATE TABLE IF NOT EXISTS activities (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    name TEXT NOT NULL,
    category TEXT, -- 'Water Sports', 'Adventure', etc.
    location TEXT,
    short_description TEXT,
    full_description TEXT,
    provider_name TEXT,
    contact_name TEXT,
    phone TEXT,
    email TEXT,
    website TEXT,
    license_number TEXT,
    duration JSONB, -- { value, unit }
    difficulty TEXT,
    min_participants INTEGER,
    max_participants INTEGER,
    min_age INTEGER,
    max_age INTEGER,
    included TEXT,
    what_to_bring TEXT,
    important_info JSONB, -- Array of flags/tags
    operating_days JSONB, -- Array of days
    time_slots JSONB, -- Array of times
    seasonality TEXT,
    pricing JSONB, -- { type, adult_price, child_price, group_discount, commission_rate }
    cancellation_policy TEXT,
    safety_info TEXT,
    images JSONB, -- Array of image URLs
    user_id UUID REFERENCES auth.users(id)
);

-- Restaurants Table
CREATE TABLE IF NOT EXISTS restaurants (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    name TEXT NOT NULL,
    dining_type TEXT, -- 'Fine Dining', 'Casual', etc.
    price_range TEXT, -- '$', '$$', etc.
    cuisine_types JSONB, -- Array of cuisines
    address TEXT,
    city TEXT,
    state TEXT,
    country TEXT,
    description TEXT,
    contact_name TEXT,
    phone TEXT,
    reservation_number TEXT,
    email TEXT,
    website TEXT,
    social_media TEXT,
    opening_hours JSONB, -- Array of { day, open, start, end }
    meal_hours JSONB, -- { lunch: { start, end }, dinner: { start, end } }
    capacity INTEGER,
    private_rooms INTEGER,
    seating_options JSONB, -- Array of options
    features JSONB, -- Array of features
    avg_cost_per_person NUMERIC,
    group_commission_rate NUMERIC,
    packages JSONB, -- Array of { name, price }
    dress_code TEXT,
    rating NUMERIC, -- Own rating
    external_rating NUMERIC, -- Google/TripAdvisor
    notes TEXT,
    images JSONB, -- Array of image URLs
    user_id UUID REFERENCES auth.users(id)
);

-- Itineraries Table
CREATE TABLE IF NOT EXISTS itineraries (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    title TEXT NOT NULL,
    client_id UUID REFERENCES clients(id),
    destination TEXT,
    start_date DATE,
    end_date DATE,
    days INTEGER,
    status TEXT DEFAULT 'draft', -- 'draft', 'sent', 'confirmed', 'completed'
    total_value NUMERIC DEFAULT 0,
    currency TEXT DEFAULT 'USD',
    ai_generated BOOLEAN DEFAULT false,
    user_id UUID REFERENCES auth.users(id)
);

-- Itinerary Activities/Items Table
CREATE TABLE IF NOT EXISTS itinerary_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    itinerary_id UUID REFERENCES itineraries(id) ON DELETE CASCADE,
    day_number INTEGER NOT NULL,
    time TIME,
    type TEXT NOT NULL, -- 'accommodation', 'transport', 'activity', 'meal', 'free'
    title TEXT NOT NULL,
    description TEXT,
    cost NUMERIC DEFAULT 0,
    -- Specific references instead of generic supplier_id
    accommodation_id UUID REFERENCES accommodations(id),
    transport_provider_id UUID REFERENCES transport_providers(id),
    activity_id UUID REFERENCES activities(id),
    restaurant_id UUID REFERENCES restaurants(id),
    status TEXT DEFAULT 'pending', -- 'confirmed', 'pending', 'cancelled'
    metadata JSONB -- Extra details specific to type
);

-- Quotations Table
CREATE TABLE IF NOT EXISTS quotations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    title TEXT NOT NULL,
    quote_number TEXT,
    client_id UUID REFERENCES clients(id),
    itinerary_id UUID REFERENCES itineraries(id),
    valid_until DATE,
    items JSONB, -- Array of { description, quantity, unitCost, clientPrice }
    tax_rate NUMERIC DEFAULT 0,
    service_fee NUMERIC DEFAULT 0,
    terms TEXT,
    status TEXT DEFAULT 'draft', -- 'draft', 'sent', 'accepted', 'rejected'
    total_amount NUMERIC DEFAULT 0,
    total_cost NUMERIC DEFAULT 0,
    total_profit NUMERIC DEFAULT 0,
    margin NUMERIC DEFAULT 0,
    user_id UUID REFERENCES auth.users(id)
);

-- RLS Policies
ALTER TABLE clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE accommodations ENABLE ROW LEVEL SECURITY;
ALTER TABLE transport_providers ENABLE ROW LEVEL SECURITY;
ALTER TABLE activities ENABLE ROW LEVEL SECURITY;
ALTER TABLE restaurants ENABLE ROW LEVEL SECURITY;
ALTER TABLE itineraries ENABLE ROW LEVEL SECURITY;
ALTER TABLE itinerary_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE quotations ENABLE ROW LEVEL SECURITY;

-- Development Policies (Allow all access for now - tighten this for production!)
CREATE POLICY "Enable all access for clients" ON clients FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Enable all access for accommodations" ON accommodations FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Enable all access for transport_providers" ON transport_providers FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Enable all access for activities" ON activities FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Enable all access for restaurants" ON restaurants FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Enable all access for itineraries" ON itineraries FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Enable all access for itinerary_items" ON itinerary_items FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Enable all access for quotations" ON quotations FOR ALL USING (true) WITH CHECK (true);
