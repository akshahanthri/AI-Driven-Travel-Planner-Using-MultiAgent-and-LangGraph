
import React from 'react';
import type { RecommendedActivity } from '../types';
import { Zap } from 'lucide-react';

interface ActivitiesCardProps {
    activities: RecommendedActivity[];
}

export const ActivitiesCard: React.FC<ActivitiesCardProps> = ({ activities }) => {
    return (
        <div className="bg-white p-6 rounded-xl shadow-lg h-full">
            <h2 className="text-xl font-bold mb-4 flex items-center text-gray-800">
                <Zap className="mr-3 text-blue-500" /> Recommended Activities
            </h2>
            <div className="space-y-4">
                {activities.map((activity, index) => (
                    <div key={index}>
                        <div className="flex justify-between items-start">
                            <h4 className="font-semibold text-gray-800">{activity.name}</h4>
                            <span className="text-sm font-medium text-green-600 bg-green-100 px-2 py-0.5 rounded-full">{activity.cost}</span>
                        </div>
                        <p className="text-sm text-gray-600 mt-1">{activity.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};
