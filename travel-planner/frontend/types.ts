
export interface TripDetails {
    destination: string;
    interestedPlaces?: string;
    startDate: string;
    endDate: string;
    travelers: string;
    budget: 'budget' | 'mid-range' | 'luxury';
    interests: string;
}

export interface ItineraryItem {
    time: string;
    activity: string;
    description: string;
}

export interface ItineraryDay {
    day: string;
    date: string;
    schedule: ItineraryItem[];
    imageUrl?: string;
}

export interface WeatherForecast {
    day: string;
    temperature: string;
    conditions: string;
    icon: 'sun' | 'cloud' | 'rain' | 'wind' | 'snow' | 'cloud-sun';
}

export interface Budget {
    flights: string;
    accommodation: string;
    food: string;
    activities: string;
    total: string;
}

export interface PackingList {
    clothing: string[];
    toiletries: string[];
    electronics: string[];
    documents: string[];
}

export interface RecommendedActivity {
    name: string;
    description: string;
    cost: string;
}

export interface Amenity {
    name: string;
    rating: number;
    description: string;
    priceRange: string;
    address: string;
}

export interface TravelPlan {
    id?: string;
    itinerary: ItineraryDay[];
    weather: WeatherForecast[];
    budget: Budget;
    packingList: PackingList;
    activities: RecommendedActivity[];
    amenities: {
        hotels: Amenity[];
        restaurants: Amenity[];
    };
}

export interface SavedPlan {
    id: string;
    name: string;
    createdAt: string;
    tripDetails: TripDetails;
    travelPlan: TravelPlan;
}
