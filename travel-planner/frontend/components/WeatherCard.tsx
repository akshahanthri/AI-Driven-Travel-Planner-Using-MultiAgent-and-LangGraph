

import React from 'react';
import type { WeatherForecast } from '../types';
import { Sun, Cloud, CloudRain, Wind, Snowflake, CloudSun } from 'lucide-react';

interface WeatherCardProps {
    weather: WeatherForecast[];
}

const WeatherIcon = ({ icon, className }: { icon: WeatherForecast['icon'], className: string }) => {
    switch (icon) {
        case 'sun': return <Sun className={className} />;
        case 'cloud': return <Cloud className={className} />;
        case 'rain': return <CloudRain className={className} />;
        case 'wind': return <Wind className={className} />;
        case 'snow': return <Snowflake className={className} />;
        case 'cloud-sun': return <CloudSun className={className} />;
        default: return <Sun className={className} />;
    }
};


export const WeatherCard: React.FC<WeatherCardProps> = ({ weather }) => {
    return (
        <div className="bg-white p-6 rounded-xl shadow-lg">
            <h2 className="text-xl font-bold mb-4 text-gray-800">Weather Forecast</h2>
            <div className="flex justify-between space-x-2">
                {weather.slice(0, 5).map((day) => (
                    <div key={day.day} className="flex-1 text-center bg-gray-100 p-3 rounded-lg">
                        <p className="font-semibold text-sm text-gray-700">{day.day.substring(0,3)}</p>
                        <WeatherIcon icon={day.icon} className="mx-auto my-2 text-yellow-500" />
                        <p className="font-bold text-gray-800">{day.temperature}</p>
                        <p className="text-xs text-gray-500 capitalize">{day.conditions}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};