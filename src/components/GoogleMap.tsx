import { useEffect, useRef, useState } from 'react';
import { MapPin } from 'lucide-react';

interface GoogleMapProps {
  locations: Array<{
    name: string;
    lat?: number;
    lng?: number;
    type?: string;
  }>;
  apiKey?: string;
}

export function GoogleMap({ locations, apiKey = 'YOUR_GOOGLE_MAPS_API_KEY' }: GoogleMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<google.maps.Map | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const markersRef = useRef<google.maps.Marker[]>([]);

  // Load Google Maps script
  useEffect(() => {
    if (window.google && window.google.maps) {
      setIsLoaded(true);
      return;
    }

    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places`;
    script.async = true;
    script.defer = true;
    script.onload = () => {
      setIsLoaded(true);
    };
    script.onerror = () => setError('Failed to load Google Maps. Please check your API key.');
    document.head.appendChild(script);

    return () => {
      // Cleanup script if component unmounts
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, [apiKey]);

  // Initialize map
  useEffect(() => {
    if (!isLoaded || !mapRef.current || map) return;

    // Default center (Sri Lanka - since that's the default destination)
    const defaultCenter = { lat: 7.8731, lng: 80.7718 };

    const newMap = new google.maps.Map(mapRef.current, {
      center: defaultCenter,
      zoom: 8,
      mapId: 'TRAVEL_ITINERARY_MAP', // Required for AdvancedMarkerElement
      disableDefaultUI: false,
      zoomControl: true,
      mapTypeControl: false,
      streetViewControl: false,
      fullscreenControl: false,
    });

    setMap(newMap);
  }, [isLoaded, map]);

  // Add markers for locations
  useEffect(() => {
    if (!map || !isLoaded || locations.length === 0) return;

    // Clear existing markers
    markersRef.current.forEach(marker => {
      marker.setMap(null);
    });
    markersRef.current = [];

    // Get bounds to fit all markers
    const bounds = new google.maps.LatLngBounds();
    let markersAdded = 0;

    // Common Sri Lankan locations for fallback
    const sriLankaLocations: { [key: string]: { lat: number; lng: number } } = {
      'colombo': { lat: 6.9271, lng: 79.8612 },
      'kandy': { lat: 7.2906, lng: 80.6337 },
      'galle': { lat: 6.0535, lng: 80.2210 },
      'sigiriya': { lat: 7.9570, lng: 80.7603 },
      'ella': { lat: 6.8667, lng: 81.0467 },
      'nuwara eliya': { lat: 6.9497, lng: 80.7891 },
      'anuradhapura': { lat: 8.3114, lng: 80.4037 },
      'polonnaruwa': { lat: 7.9403, lng: 81.0188 },
      'yala': { lat: 6.3725, lng: 81.5185 },
      'bentota': { lat: 6.4258, lng: 79.9951 },
      'mirissa': { lat: 5.9467, lng: 80.4583 },
      'dambulla': { lat: 7.8606, lng: 80.6517 },
      'trincomalee': { lat: 8.5874, lng: 81.2152 },
      'arugam bay': { lat: 6.8422, lng: 81.8364 },
      'negombo': { lat: 7.2083, lng: 79.8358 }
    };

    locations.forEach((location, index) => {
      // Use provided coordinates or geocode the location name
      if (location.lat && location.lng) {
        addMarker(location.lat, location.lng, location.name, location.type);
      } else {
        // Try to find in Sri Lanka locations first
        const locationLower = location.name.toLowerCase();
        let found = false;

        for (const [key, coords] of Object.entries(sriLankaLocations)) {
          if (locationLower.includes(key)) {
            addMarker(coords.lat, coords.lng, location.name, location.type);
            found = true;
            break;
          }
        }

        // If not found in common locations, try geocoding
        if (!found) {
          const geocoder = new google.maps.Geocoder();
          const searchQuery = location.name.includes('Sri Lanka') 
            ? location.name 
            : `${location.name}, Sri Lanka`;
          
          geocoder.geocode({ address: searchQuery }, (results, status) => {
            if (status === 'OK' && results && results[0]) {
              const position = results[0].geometry.location;
              addMarker(position.lat(), position.lng(), location.name, location.type);
            }
          });
        }
      }
    });

    function addMarker(lat: number, lng: number, title: string, type?: string) {
      const position = { lat, lng };
      
      // Custom marker colors based on type
      let markerColor = '#00A0A0'; // teal default
      if (type === 'accommodation') markerColor = '#3B82F6'; // blue
      if (type === 'activity') markerColor = '#F97316'; // orange
      if (type === 'meal') markerColor = '#10B981'; // green
      if (type === 'transport') markerColor = '#8B5CF6'; // purple

      // Use classic Marker with colored SVG icon
      const marker = new google.maps.Marker({
        position,
        map,
        title,
        icon: {
          path: google.maps.SymbolPath.CIRCLE,
          scale: 10,
          fillColor: markerColor,
          fillOpacity: 1,
          strokeColor: '#ffffff',
          strokeWeight: 3,
        },
      });

      // Add info window
      const infoWindow = new google.maps.InfoWindow({
        content: `<div style="padding: 8px; font-family: system-ui; font-size: 14px;"><strong>${title}</strong></div>`,
      });

      marker.addListener('click', () => {
        infoWindow.open(map, marker);
      });

      markersRef.current.push(marker);
      bounds.extend(position);
      markersAdded++;
      
      // Fit bounds after all markers are added
      if (markersAdded === locations.length) {
        setTimeout(() => {
          map.fitBounds(bounds);
          
          // Don't zoom in too much for a single location
          const listener = google.maps.event.addListener(map, 'idle', () => {
            const zoom = map.getZoom();
            if (zoom && zoom > 15) map.setZoom(15);
            google.maps.event.removeListener(listener);
          });
        }, 100);
      }
    }

    // Cleanup markers on unmount
    return () => {
      markersRef.current.forEach(marker => {
        marker.setMap(null);
      });
      markersRef.current = [];
    };
  }, [map, locations, isLoaded]);

  if (error) {
    return (
      <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center">
        <div className="text-center text-gray-500 p-4">
          <MapPin className="w-12 h-12 mx-auto mb-2 text-red-500" />
          <p className="text-red-600">{error}</p>
          <p className="text-sm mt-2">Please check your Google Maps API key</p>
        </div>
      </div>
    );
  }

  if (!isLoaded) {
    return (
      <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center">
        <div className="text-center text-gray-500">
          <MapPin className="w-12 h-12 mx-auto mb-2 animate-pulse" />
          <p>Loading map...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      <div ref={mapRef} className="aspect-square rounded-lg" />
    </div>
  );
}