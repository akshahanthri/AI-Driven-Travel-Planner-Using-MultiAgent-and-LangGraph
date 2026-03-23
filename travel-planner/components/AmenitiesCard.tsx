import React, { useState } from 'react';
import type { Amenity } from '../types';
import { Building, UtensilsCrossed, Star, Map, ExternalLink } from 'lucide-react';

interface AmenitiesCardProps {
    amenities: {
        hotels: Amenity[];
        restaurants: Amenity[];
    };
}

const StarRating: React.FC<{ rating: number }> = ({ rating }) => (
    <div className="flex items-center">
        {[...Array(5)].map((_, i) => (
            <Star key={i} size={14} className={i < Math.round(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'} />
        ))}
    </div>
);

const AmenityItem: React.FC<{ amenity: Amenity; onHover: (name: string | null) => void }> = ({ amenity, onHover }) => (
    <div onMouseEnter={() => onHover(amenity.name)} onMouseLeave={() => onHover(null)}>
        <div className="flex justify-between items-start">
            <h4 className="font-semibold text-gray-800">{amenity.name}</h4>
            <div className="flex items-center gap-2">
                <StarRating rating={amenity.rating} />
                <span className="text-sm font-medium text-indigo-600 bg-indigo-100 px-2 py-0.5 rounded-full">{amenity.priceRange}</span>
            </div>
        </div>
        <p className="text-sm text-gray-600 mt-1">{amenity.description}</p>
        <div className="text-xs text-gray-500 mt-2 flex justify-between items-center">
             <p className="truncate pr-2">{amenity.address}</p>
             <a 
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(amenity.address)}`} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center text-blue-500 hover:underline flex-shrink-0"
            >
                View on Map <ExternalLink size={12} className="ml-1" />
            </a>
        </div>
    </div>
);

// A simple hash function to get somewhat consistent "random" positions for markers
const getPosition = (name: string, index: number, total: number) => {
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
        hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    const x = (hash & 0xffff) % 80 + 10; // 10% to 90%
    // A more deliberate y positioning to avoid overlap
    const y = total > 1 ? (index / (total - 1)) * 70 + 15 : 50; // Center if only one item
    return { top: `${y}%`, left: `${x}%` };
};

export const AmenitiesCard: React.FC<AmenitiesCardProps> = ({ amenities }) => {
    const [hoveredAmenity, setHoveredAmenity] = useState<string | null>(null);
    const allAmenities = [...amenities.hotels, ...amenities.restaurants];

    return (
        <div className="bg-white p-6 rounded-xl shadow-lg h-full flex flex-col">
            <h2 className="text-xl font-bold mb-4 flex items-center text-gray-800">
                <Map className="mr-3 text-blue-500" /> Nearby Amenities
            </h2>

            <div className="relative w-full h-48 rounded-lg overflow-hidden bg-gray-200 mb-6">
                <img src="https://storage.googleapis.com/aistudio-hosting/generative-ai-studio/static/site/images/landing/map-bg.png" className="w-full h-full object-cover opacity-80" alt="Map background" />
                <div className="absolute inset-0 bg-blue-900/10"></div>
                
                {amenities.hotels.map((hotel, index) => {
                    const pos = getPosition(hotel.name, index, amenities.hotels.length);
                    return (
                        <div key={hotel.name} className="absolute transition-transform duration-300" style={{ top: pos.top, left: pos.left, transform: `translate(-50%, -50%) ${hoveredAmenity === hotel.name ? 'scale(1.5)' : 'scale(1)'}` }}>
                            <Building size={16} className={`text-white transition-colors duration-300 ${hoveredAmenity === hotel.name ? 'text-pink-400' : 'text-indigo-600'}`} style={{filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.7))'}}/>
                        </div>
                    );
                })}
                {amenities.restaurants.map((restaurant, index) => {
                    const pos = getPosition(restaurant.name, index, amenities.restaurants.length);
                     return (
                        <div key={restaurant.name} className="absolute transition-transform duration-300" style={{ top: pos.top, left: pos.left, transform: `translate(-50%, -50%) ${hoveredAmenity === restaurant.name ? 'scale(1.5)' : 'scale(1)'}` }}>
                            <UtensilsCrossed size={16} className={`transition-colors duration-300 ${hoveredAmenity === restaurant.name ? 'text-pink-400' : 'text-green-500'}`} style={{filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.7))'}}/>
                        </div>
                    );
                })}
            </div>

            <div className="space-y-6 flex-grow">
                <div>
                    <h3 className="text-lg font-semibold flex items-center text-gray-700 mb-2">
                        <Building size={18} className="mr-2" /> Hotels
                    </h3>
                    <div className="space-y-4">
                        {amenities.hotels.map((hotel, index) => <AmenityItem key={index} amenity={hotel} onHover={setHoveredAmenity} />)}
                    </div>
                </div>
                <div className="border-t pt-4">
                    <h3 className="text-lg font-semibold flex items-center text-gray-700 mb-2">
                        <UtensilsCrossed size={18} className="mr-2" /> Restaurants
                    </h3>
                    <div className="space-y-4">
                        {amenities.restaurants.map((restaurant, index) => <AmenityItem key={index} amenity={restaurant} onHover={setHoveredAmenity} />)}
                    </div>
                </div>
            </div>
        </div>
    );
};