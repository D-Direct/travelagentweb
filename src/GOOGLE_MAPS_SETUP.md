# Google Maps API Setup

## How to Get Your Google Maps API Key

1. **Go to Google Cloud Console**
   - Visit: https://console.cloud.google.com/

2. **Create a New Project** (or select existing)
   - Click "Select a project" → "New Project"
   - Give it a name like "Travel Itinerary App"

3. **Enable APIs**
   - Go to "APIs & Services" → "Library"
   - Search for and enable:
     - **Maps JavaScript API** ✅ (Required)
     - **Geocoding API** ✅ (Required for location search)
     - **Places API** (optional, for better location data)

4. **Create API Key**
   - Go to "APIs & Services" → "Credentials"
   - Click "+ CREATE CREDENTIALS" → "API key"
   - Copy your new API key

5. **Configure Map ID** (Required for Advanced Markers)
   - Go to "Maps" → "Map Management" in Google Cloud Console
   - Click "+ CREATE MAP ID"
   - Name: "Travel Itinerary Map"
   - Map type: JavaScript
   - **Note**: The code already includes a Map ID ('TRAVEL_ITINERARY_MAP'), but you may need to create one in your Google Cloud project for production use

6. **Restrict Your API Key** (recommended for security)
   - Click on your API key to edit it
   - Under "Application restrictions":
     - Select "HTTP referrers (web sites)"
     - Add your domain (e.g., `*.yourapp.com/*` or `localhost:*` for development)
   - Under "API restrictions":
     - Select "Restrict key"
     - Choose: Maps JavaScript API, Geocoding API, Places API

7. **Add API Key to Your App**
   - Open `/components/ItineraryBuilder.tsx`
   - Find line ~560 with `apiKey="YOUR_GOOGLE_MAPS_API_KEY"`
   - Replace with your actual key: `apiKey="AIza...your-key-here"`

## Important Notes

- **Free Tier**: Google Maps gives you $200 free credit per month
- **Billing**: You need to enable billing, but won't be charged unless you exceed free tier
- **Security**: Always restrict your API key to specific domains
- **Testing**: For local development, you can add `localhost` as an allowed referrer
- **New API**: This uses the modern `AdvancedMarkerElement` (not the deprecated `Marker` API)

## Features Enabled

The map integration includes:
- ✅ Modern AdvancedMarkerElement API (no deprecation warnings)
- ✅ Automatic geocoding of location names
- ✅ Sri Lanka location database (15+ popular destinations pre-configured)
- ✅ Color-coded markers by activity type (accommodation=blue, activity=orange, etc.)
- ✅ Interactive info windows on marker click
- ✅ Auto-zoom to fit all locations
- ✅ Location list synchronized with map
- ✅ Proper async loading (no console warnings)

## Default Location

The map defaults to **Sri Lanka** (7.8731°N, 80.7718°E) and includes common destinations like:
- Colombo, Kandy, Galle
- Sigiriya, Ella, Nuwara Eliya
- Yala National Park, Mirissa
- And 7 more popular locations!