import { supabase } from '../utils/supabase/client';
import { Database } from '../types/supabase';

export type TransportProvider = Database['public']['Tables']['transport_providers']['Row'];
export type TransportProviderInsert = Database['public']['Tables']['transport_providers']['Insert'];
export type TransportProviderUpdate = Database['public']['Tables']['transport_providers']['Update'];

export const transportService = {
    async getTransportProviders() {
        const { data, error } = await supabase
            .from('transport_providers')
            .select('*')
            .order('created_at', { ascending: false });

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

    async createTransportProvider(provider: TransportProviderInsert) {
        const { data, error } = await supabase
            .from('transport_providers')
            .insert(provider)
            .select()
            .single();

        if (error) throw error;
        return data;
    },

    async updateTransportProvider(id: string, updates: TransportProviderUpdate) {
        const { data, error } = await supabase
            .from('transport_providers')
            .update(updates)
            .eq('id', id)
            .select()
            .single();

        if (error) throw error;
        return data;
    },

    async deleteTransportProvider(id: string) {
        const { error } = await supabase
            .from('transport_providers')
            .delete()
            .eq('id', id);

        if (error) throw error;
    }
};
