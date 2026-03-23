import { GoogleGenAI, Type, Modality } from "@google/genai";
import type { TripDetails, TravelPlan } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const travelPlanSchema = {
    type: Type.OBJECT,
    properties: {
        itinerary: {
            type: Type.ARRAY,
            description: "A day-by-day travel itinerary.",
            items: {
                type: Type.OBJECT,
                properties: {
                    day: { type: Type.STRING },
                    date: { type: Type.STRING },
                    schedule: {
                        type: Type.ARRAY,
                        items: {
                            type: Type.OBJECT,
                            properties: {
                                time: { type: Type.STRING },
                                activity: { type: Type.STRING },
                                description: { type: Type.STRING },
                            },
                            required: ["time", "activity", "description"],
                        },
                    },
                },
                required: ["day", "date", "schedule"],
            },
        },
        weather: {
            type: Type.ARRAY,
            description: "A 5-day weather forecast.",
            items: {
                type: Type.OBJECT,
                properties: {
                    day: { type: Type.STRING },
                    temperature: { type: Type.STRING, description: "Temperature in Celsius, e.g., 25°C" },
                    conditions: { type: Type.STRING },
                    icon: { type: Type.STRING, enum: ['sun', 'cloud', 'rain', 'wind', 'snow', 'cloud-sun'] },
                },
                required: ["day", "temperature", "conditions", "icon"],
            },
        },
        budget: {
            type: Type.OBJECT,
            description: "An estimated budget for the trip.",
            properties: {
                flights: { type: Type.STRING },
                accommodation: { type: Type.STRING },
                food: { type: Type.STRING },
                activities: { type: Type.STRING },
                total: { type: Type.STRING },
            },
            required: ["flights", "accommodation", "food", "activities", "total"],
        },
        packingList: {
            type: Type.OBJECT,
            properties: {
                clothing: { type: Type.ARRAY, items: { type: Type.STRING } },
                toiletries: { type: Type.ARRAY, items: { type: Type.STRING } },
                electronics: { type: Type.ARRAY, items: { type: Type.STRING } },
                documents: { type: Type.ARRAY, items: { type: Type.STRING } },
            },
            required: ["clothing", "toiletries", "electronics", "documents"],
        },
        activities: {
            type: Type.ARRAY,
            description: "Recommended local activities.",
            items: {
                type: Type.OBJECT,
                properties: {
                    name: { type: Type.STRING },
                    description: { type: Type.STRING },
                    cost: { type: Type.STRING },
                },
                required: ["name", "description", "cost"],
            },
        },
        amenities: {
            type: Type.OBJECT,
            properties: {
                hotels: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            name: { type: Type.STRING },
                            rating: { type: Type.NUMBER },
                            description: { type: Type.STRING },
                            priceRange: { type: Type.STRING, description: "e.g., $, $$, $$$" },
                            address: { type: Type.STRING, description: "A plausible street address for the location." },
                        },
                        required: ["name", "rating", "description", "priceRange", "address"],
                    },
                },
                restaurants: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            name: { type: Type.STRING },
                            rating: { type: Type.NUMBER },
                            description: { type: Type.STRING },
                            priceRange: { type: Type.STRING, description: "e.g., $, $$, $$$" },
                             address: { type: Type.STRING, description: "A plausible street address for the location." },
                        },
                        required: ["name", "rating", "description", "priceRange", "address"],
                    },
                },
            },
            required: ["hotels", "restaurants"],
        },
    },
    required: ["itinerary", "weather", "budget", "packingList", "activities", "amenities"],
};

export const generateTravelPlan = async (details: TripDetails): Promise<TravelPlan> => {
    const requestDetails = [
        `- Destination: ${details.destination}`,
        details.interestedPlaces ? `- Specific Places of Interest: ${details.interestedPlaces}` : null,
        `- Dates: ${details.startDate} to ${details.endDate}`,
        `- Number of Travelers: ${details.travelers}`,
        `- Budget: ${details.budget}`,
        `- Interests: ${details.interests}`
    ].filter(Boolean).join('\n        ');

    const prompt = `
        You are a world-class AI travel planner composed of a team of specialized agents. Given the following travel request, generate a complete and comprehensive travel plan in a structured JSON format.

        Travel Request:
        ${requestDetails}

        Your response MUST be a single JSON object that strictly adheres to the provided schema.

        The agents and their responsibilities are:
        1.  **Itinerary Generator:** Create a detailed, day-by-day, time-based itinerary. Include at least 3-4 activities per day with descriptions.
        2.  **Weather Agent:** Provide a realistic 5-day weather forecast for the destination for the given dates, including temperature (in Celsius), conditions (e.g., "Sunny", "Cloudy"), and a suitable icon name from the enum.
        3.  **Budget Estimator:** Provide a detailed budget breakdown for the trip, including estimated costs for flights, accommodation, food, and activities, and a total estimate. Provide a range for each category.
        4.  **Packing List Agent:** Generate a context-aware packing list categorized into 'Clothing', 'Toiletries', 'Electronics', and 'Documents'.
        5.  **Activities Recommender:** Suggest 3-5 unique local activities or experiences that align with the user's interests, including a brief description and an estimated cost.
        6.  **Amenities Agent:** Recommend 2 hotels and 3 restaurants. For each, provide the name, a star rating (out of 5), a short description, a plausible street address, and a general price range (e.g., $, $$, $$$).

        Generate the response now.
    `;

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [{ parts: [{ text: prompt }] }],
        config: {
            responseMimeType: 'application/json',
            responseSchema: travelPlanSchema,
        },
    });

    const jsonText = response.text.trim();
    let plan: TravelPlan;
    try {
        plan = JSON.parse(jsonText) as TravelPlan;
    } catch (e) {
        console.error("Failed to parse Gemini response:", jsonText);
        throw new Error("The AI response was not in the expected format.");
    }

    const imageGenerationPromises = plan.itinerary.map(async (day) => {
        const mainActivities = day.schedule.map(s => s.activity).slice(0, 2).join(', ');
        const imagePrompt = `A beautiful, high-quality, photorealistic travel photo representing these activities: ${mainActivities} in ${details.destination}. Clean, vibrant, and inspiring. No text or logos.`;

        try {
            const imageResponse = await ai.models.generateContent({
                model: 'gemini-2.5-flash-image',
                contents: { parts: [{ text: imagePrompt }] },
                config: {
                    responseModalities: [Modality.IMAGE],
                },
            });

            for (const part of imageResponse.candidates?.[0]?.content?.parts ?? []) {
                if (part.inlineData) {
                    const base64ImageBytes: string = part.inlineData.data;
                    day.imageUrl = `data:image/png;base64,${base64ImageBytes}`;
                    break; 
                }
            }
        } catch (error) {
            console.error(`Failed to generate image for day ${day.day}:`, error);
        }
    });

    await Promise.all(imageGenerationPromises);

    return plan;
};