# AI Integration Setup Guide

This application uses **Google Gemini AI** to generate travel itineraries automatically.

## 🔑 Getting Your Gemini API Key

### Step 1: Get a Free API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click **"Get API Key"** or **"Create API Key"**
4. Copy your API key (it starts with `AIzaSy...`)

### Step 2: Add Your API Key to the Application

Open `/components/CreateItinerary.tsx` and find this line (around line 96):

```javascript
const GEMINI_API_KEY = 'AIzaSyBnN9xPQQQQQQQQQQQQQQQQQQQQQQQ'; // Replace with your actual API key
```

Replace the placeholder with your actual API key:

```javascript
const GEMINI_API_KEY = 'AIzaSyC_YOUR_ACTUAL_API_KEY_HERE';
```

## ✅ Testing the AI Integration

1. Navigate to **Create Itinerary** → **AI Wizard**
2. Fill in the form:
   - **Destination**: "Maldives"
   - **Duration**: "5 days"
   - **Travelers**: "2 adults"
   - **Description**: "A romantic honeymoon with luxury overwater villas, snorkeling, and spa. Budget $5000."
3. Click **"Generate Itinerary"**
4. Wait 5-10 seconds for AI to generate the itinerary
5. You'll be redirected to the Itinerary Builder with the AI-generated content

## 🎯 How It Works

### 1. User Input
The AI Wizard collects:
- Destination (e.g., "Maldives")
- Duration (e.g., "7 days")
- Number of travelers (e.g., "2 adults")
- Detailed description (preferences, budget, interests)
- Options (Google hotel suggestions, supplier database)

### 2. Prompt Construction
The app constructs a detailed prompt for Gemini:

```
You are an expert travel agent creating detailed day-by-day itineraries...

DESTINATION: Maldives
DURATION: 7 days
TRAVELERS: 2 adults

TRIP DESCRIPTION:
A romantic honeymoon to the Maldives for 7 days. Looking for luxury 
overwater villas, snorkeling, sunset cruises, and spa experiences. 
Budget is around $8000.

PREFERENCES:
- Use real hotel names and popular attractions
- Prefer verified travel suppliers
```

### 3. AI Response
Gemini returns a structured JSON response:

```json
{
  "title": "Maldives Romantic Honeymoon",
  "days": [
    {
      "day": 1,
      "date": "Dec 15",
      "title": "Arrival & Resort Check-in"
    }
  ],
  "activities": [
    {
      "id": 1,
      "dayId": 1,
      "time": "10:00 AM",
      "type": "transport",
      "title": "Airport Transfer",
      "description": "Speedboat transfer from airport to resort",
      "cost": 200,
      "status": "pending"
    }
  ]
}
```

### 4. Display in Builder
The generated itinerary is loaded into the Itinerary Builder where you can:
- Edit any activity
- Add/remove activities
- Drag & drop to reorder
- Link to suppliers from your database
- Calculate costs
- Export to PDF

## 🚨 Troubleshooting

### Error: "Failed to generate itinerary"
- Check that your API key is correct
- Verify you have internet connection
- Check browser console for detailed error messages

### Error: "Gemini API error: 400"
- Your API key may be invalid
- Get a new key from Google AI Studio

### Error: "No response from Gemini"
- The API may be temporarily down
- Try again in a few minutes

### Generated itinerary looks strange
- The AI is parsing the JSON incorrectly
- Try with simpler, more specific descriptions
- Avoid special characters in your description

## 💰 API Costs

**Gemini 1.5 Flash is FREE** for:
- 15 requests per minute
- 1 million requests per day
- 1,500 requests per day (free tier)

This is more than enough for a travel agency SaaS application!

## 🔒 Security Note

⚠️ **Important**: For production applications, **NEVER** store API keys in frontend code!

Instead, you should:
1. Create a backend API endpoint
2. Store the API key in environment variables on your server
3. Have your frontend call YOUR backend, which then calls Gemini
4. This prevents users from seeing or stealing your API key

For this prototype/mockup, the frontend implementation is fine for testing.

## 📚 Advanced Configuration

### Adjusting AI Creativity

In `/components/CreateItinerary.tsx`, find:

```javascript
generationConfig: {
  temperature: 0.7,  // Change this: 0.0 = predictable, 1.0 = creative
  maxOutputTokens: 4096,
}
```

- **Lower temperature (0.2-0.5)**: More consistent, predictable itineraries
- **Higher temperature (0.7-0.9)**: More creative, varied suggestions

### Using Different AI Models

You can switch to other Gemini models:

- `gemini-1.5-flash` (current - fastest, cheapest)
- `gemini-1.5-pro` (more powerful, better for complex requests)
- `gemini-2.0-flash-exp` (experimental, latest features)

Change the model in the API URL:
```javascript
https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-pro:generateContent
```

## 📞 Support

- [Gemini API Documentation](https://ai.google.dev/docs)
- [Google AI Studio](https://makersuite.google.com/)
- [Pricing Information](https://ai.google.dev/pricing)
