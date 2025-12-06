import { supabase } from '../utils/supabase/client';
import { Database } from '../types/supabase';

export const clientService = {
    async getClients() {
        const { data, error } = await supabase
            .from('clients')
            .select('*')
            .order('name');

        if (error) throw error;
        return data;
    },

    async getClient(id: string) {
        const { data, error } = await supabase
            .from('clients')
            .select('*')
            .eq('id', id)
            .single();

        if (error) throw error;
        return data;
    }
};

export const accommodationService = {
    async getAccommodations() {
        const { data, error } = await supabase
            .from('accommodations')
            .select('*')
            .order('name');

        if (error) throw error;
        return data;
    },

    async getAccommodation(id: string) {
        const { data, error } = await supabase
            .from('accommodations')
            .select('*')
            .eq('id', id)
            .single();

        if (error) throw error;
        return data;
    },

    async createAccommodation(accommodation: Database['public']['Tables']['accommodations']['Insert']) {
        const { data, error } = await supabase
            .from('accommodations')
            .insert(accommodation)
            .select()
            .single();

        if (error) throw error;
        return data;
    },

    async updateAccommodation(id: string, updates: Partial<Database['public']['Tables']['accommodations']['Row']>) {
        const { data, error } = await supabase
            .from('accommodations')
            .update(updates)
            .eq('id', id)
            .select()
            .single();

        if (error) throw error;
        return data;
    }
};

export const transportService = {
    async getTransportProviders() {
        const { data, error } = await supabase
            .from('transport_providers')
            .select('*')
            .order('name');

        if (error) throw error;
        return data;
    },

    async getTransportProvider(id: string) {
        const { data, error } = await supabase
            .from('transport_providers')
            .select('*')
            .eq('id', id)
            .single();

        if (error) throw error;
        return data;
    },

    async createTransportProvider(provider: Database['public']['Tables']['transport_providers']['Insert']) {
        const { data, error } = await supabase
            .from('transport_providers')
            .insert(provider)
            .select()
            .single();

        if (error) throw error;
        return data;
    },

    async updateTransportProvider(id: string, updates: Partial<Database['public']['Tables']['transport_providers']['Row']>) {
        const { data, error } = await supabase
            .from('transport_providers')
            .update(updates)
            .eq('id', id)
            .select()
            .single();

        if (error) throw error;
        return data;
    }
};

export const activityService = {
    async getActivities() {
        const { data, error } = await supabase
            .from('activities')
            .select('*')
            .order('name');

        if (error) throw error;
        return data;
    },

    async getActivity(id: string) {
        const { data, error } = await supabase
            .from('activities')
            .select('*')
            .eq('id', id)
            .single();

        if (error) throw error;
        return data;
    },

    async createActivity(activity: Database['public']['Tables']['activities']['Insert']) {
        const { data, error } = await supabase
            .from('activities')
            .insert(activity)
            .select()
            .single();

        if (error) throw error;
        return data;
    },

    async updateActivity(id: string, updates: Partial<Database['public']['Tables']['activities']['Row']>) {
        const { data, error } = await supabase
            .from('activities')
            .update(updates)
            .eq('id', id)
            .select()
            .single();

        if (error) throw error;
        return data;
    }
};

export const restaurantService = {
    async getRestaurants() {
        const { data, error } = await supabase
            .from('restaurants')
            .select('*')
            .order('name');

        if (error) throw error;
        return data;
    },

    async getRestaurant(id: string) {
        const { data, error } = await supabase
            .from('restaurants')
            .select('*')
            .eq('id', id)
            .single();

        if (error) throw error;
        return data;
    },

    async createRestaurant(restaurant: Database['public']['Tables']['restaurants']['Insert']) {
        const { data, error } = await supabase
            .from('restaurants')
            .insert(restaurant)
            .select()
            .single();

        if (error) throw error;
        return data;
    },

    async updateRestaurant(id: string, updates: Partial<Database['public']['Tables']['restaurants']['Row']>) {
        const { data, error } = await supabase
            .from('restaurants')
            .update(updates)
            .eq('id', id)
            .select()
            .single();

        if (error) throw error;
        return data;
    }
};

export const itineraryService = {
    async getItineraries() {
        const { data, error } = await supabase
            .from('itineraries')
            .select('*, clients(name)')
            .order('created_at', { ascending: false });

        if (error) throw error;
        return data;
    },

    async getItinerary(id: string) {
        const { data, error } = await supabase
            .from('itineraries')
            .select('*, itinerary_items(*)')
            .eq('id', id)
            .single();

        if (error) throw error;
        return data;
    },

    async createItinerary(itinerary: Database['public']['Tables']['itineraries']['Insert']) {
        const { data, error } = await supabase
            .from('itineraries')
            .insert(itinerary)
            .select()
            .single();

        if (error) throw error;
        return data;
    }
};

export const quotationService = {
    async getQuotations() {
        const { data, error } = await supabase
            .from('quotations')
            .select('*, clients(name)')
            .order('updated_at', { ascending: false });

        if (error) throw error;
        return data;
    },

    async getQuotation(id: string) {
        const { data, error } = await supabase
            .from('quotations')
            .select('*')
            .eq('id', id)
            .single();

        if (error) throw error;
        return data;
    },

    async createQuotation(quotation: Database['public']['Tables']['quotations']['Insert']) {
        const { data, error } = await supabase
            .from('quotations')
            .insert(quotation)
            .select()
            .single();

        if (error) throw error;
        return data;
    },

    async updateQuotation(id: string, updates: Partial<Database['public']['Tables']['quotations']['Row']>) {
        const { data, error } = await supabase
            .from('quotations')
            .update(updates)
            .eq('id', id)
            .select()
            .single();

        if (error) throw error;
        return data;
    }
};
