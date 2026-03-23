
import React, { useState } from 'react';
import type { TripDetails } from '../types';

interface PlannerFormProps {
    onPlanRequest: (details: TripDetails) => void;
    isLoading: boolean;
}

export const PlannerForm: React.FC<PlannerFormProps> = ({ onPlanRequest, isLoading }) => {
    const [destination, setDestination] = useState('');
    const [interestedPlaces, setInterestedPlaces] = useState('');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [travelers, setTravelers] = useState('2');
    const [budget, setBudget] = useState<TripDetails['budget']>('mid-range');
    const [interests, setInterests] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!destination || !startDate || !endDate) {
            alert("Please fill in the destination and dates.");
            return;
        }
        onPlanRequest({ destination, interestedPlaces, startDate, endDate, travelers, budget, interests });
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white/10 backdrop-blur-md p-6 sm:p-8 rounded-2xl shadow-2xl border border-white/20">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className="md:col-span-3">
                    <label htmlFor="destination" className="block text-sm font-medium mb-1">Destination</label>
                    <input
                        type="text"
                        id="destination"
                        value={destination}
                        onChange={(e) => setDestination(e.target.value)}
                        placeholder="e.g., Paris, France"
                        className="w-full bg-white/20 text-white placeholder-gray-300 border border-transparent focus:ring-2 focus:ring-blue-400 focus:border-transparent rounded-lg p-3 transition"
                        required
                    />
                </div>
                <div className="md:col-span-3">
                    <label htmlFor="interestedPlaces" className="block text-sm font-medium mb-1">Specific Places of Interest (e.g., states, cities, landmarks)</label>
                    <input
                        type="text"
                        id="interestedPlaces"
                        value={interestedPlaces}
                        onChange={(e) => setInterestedPlaces(e.target.value)}
                        placeholder="e.g., California, Kyoto, Eiffel Tower"
                        className="w-full bg-white/20 text-white placeholder-gray-300 border border-transparent focus:ring-2 focus:ring-blue-400 focus:border-transparent rounded-lg p-3 transition"
                    />
                </div>
                <div>
                    <label htmlFor="startDate" className="block text-sm font-medium mb-1">Start Date</label>
                    <input
                        type="date"
                        id="startDate"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        className="w-full bg-white/20 text-white border border-transparent focus:ring-2 focus:ring-blue-400 focus:border-transparent rounded-lg p-3 transition"
                        required
                    />
                </div>
                <div>
                    <label htmlFor="endDate" className="block text-sm font-medium mb-1">End Date</label>
                    <input
                        type="date"
                        id="endDate"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                        className="w-full bg-white/20 text-white border border-transparent focus:ring-2 focus:ring-blue-400 focus:border-transparent rounded-lg p-3 transition"
                        required
                    />
                </div>
                <div>
                     <label htmlFor="budget" className="block text-sm font-medium mb-1">Budget</label>
                     <select id="budget" value={budget} onChange={(e) => setBudget(e.target.value as TripDetails['budget'])} className="w-full bg-white/20 text-white border border-transparent focus:ring-2 focus:ring-blue-400 focus:border-transparent rounded-lg p-3 transition appearance-none bg-no-repeat bg-right pr-8" style={{backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%23fff' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`}}>
                         <option value="budget" className="text-black">Budget</option>
                         <option value="mid-range" className="text-black">Mid-Range</option>
                         <option value="luxury" className="text-black">Luxury</option>
                     </select>
                </div>
            </div>
            <div className="mb-6">
                <label htmlFor="interests" className="block text-sm font-medium mb-1">Interests & Preferences</label>
                <textarea
                    id="interests"
                    value={interests}
                    onChange={(e) => setInterests(e.target.value)}
                    placeholder="e.g., museums, hiking, fine dining, relaxing on the beach"
                    rows={3}
                    className="w-full bg-white/20 text-white placeholder-gray-300 border border-transparent focus:ring-2 focus:ring-blue-400 focus:border-transparent rounded-lg p-3 transition"
                ></textarea>
            </div>
            <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 disabled:bg-blue-300 disabled:cursor-not-allowed disabled:scale-100 flex items-center justify-center shadow-lg"
            >
                {isLoading ? (
                    <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Crafting Your Journey...
                    </>
                ) : (
                    'Generate My Travel Plan'
                )}
            </button>
        </form>
    );
};