import type { TripDetails, TravelPlan } from "../types";

// The backend server URL.
// Ensure your Python backend is running on this address.
const API_URL = "http://127.0.0.1:8000";

export const generateTravelPlan = async (details: TripDetails): Promise<TravelPlan> => {
    console.log("Sending request to backend with details:", details);

    const response = await fetch(`${API_URL}/generate-plan`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(details),
    });

    if (!response.ok) {
        const errorBody = await response.text();
        console.error("Backend request failed:", response.status, errorBody);
        throw new Error(`Request failed with status ${response.status}: ${errorBody}`);
    }

    const travelPlan: TravelPlan = await response.json();
    console.log("Received travel plan from backend:", travelPlan);

    return travelPlan;
};
