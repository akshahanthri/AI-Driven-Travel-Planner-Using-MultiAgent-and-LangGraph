

import React from 'react';
import type { ItineraryDay } from '../types';
import { MapPin, Clock } from 'lucide-react';

interface ItineraryCardProps {
    itinerary: ItineraryDay[];
}

export const ItineraryCard: React.FC<ItineraryCardProps> = ({ itinerary }) => {
    return (
        <div className="bg-white p-6 rounded-xl shadow-lg h-full">
            <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-800">
                <MapPin className="mr-3 text-blue-500" /> Daily Itinerary
            </h2>
            <div className="space-y-8">
                {itinerary.map((day) => (
                    <div key={day.day}>
                        {day.imageUrl && (
                            <div className="mb-4 rounded-lg overflow-hidden shadow-md">
                                <img src={day.imageUrl} alt={`Activities for ${day.day}`} className="w-full h-40 object-cover" />
                            </div>
                        )}
                        <div className="border-l-4 border-blue-500 pl-4">
                            <h3 className="text-lg font-semibold text-gray-700">{day.day} - {day.date}</h3>
                            <div className="mt-2 space-y-3">
                                {day.schedule.map((item, index) => (
                                    <div key={index} className="flex items-start">
                                        <div className="flex-shrink-0 flex items-center text-sm font-medium text-blue-600 mr-4">
                                            <Clock size={16} className="mr-1.5" />
                                            {item.time}
                                        </div>
                                        <div>
                                            <p className="font-semibold text-gray-800">{item.activity}</p>
                                            <p className="text-sm text-gray-600">{item.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};