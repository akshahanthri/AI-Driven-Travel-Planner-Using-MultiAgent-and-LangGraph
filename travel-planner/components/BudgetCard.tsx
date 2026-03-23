
import React from 'react';
import type { Budget } from '../types';
import { Wallet, Plane, Hotel, Utensils, Ticket } from 'lucide-react';

interface BudgetCardProps {
    budget: Budget;
}

export const BudgetCard: React.FC<BudgetCardProps> = ({ budget }) => {
    return (
        <div className="bg-white p-6 rounded-xl shadow-lg">
            <h2 className="text-xl font-bold mb-4 flex items-center text-gray-800">
                <Wallet className="mr-3 text-blue-500" /> Estimated Budget
            </h2>
            <div className="space-y-3">
                <div className="flex justify-between items-center">
                    <span className="flex items-center text-gray-600"><Plane size={16} className="mr-2" /> Flights</span>
                    <span className="font-semibold text-gray-800">{budget.flights}</span>
                </div>
                 <div className="flex justify-between items-center">
                    <span className="flex items-center text-gray-600"><Hotel size={16} className="mr-2" /> Accommodation</span>
                    <span className="font-semibold text-gray-800">{budget.accommodation}</span>
                </div>
                 <div className="flex justify-between items-center">
                    <span className="flex items-center text-gray-600"><Utensils size={16} className="mr-2" /> Food</span>
                    <span className="font-semibold text-gray-800">{budget.food}</span>
                </div>
                 <div className="flex justify-between items-center">
                    <span className="flex items-center text-gray-600"><Ticket size={16} className="mr-2" /> Activities</span>
                    <span className="font-semibold text-gray-800">{budget.activities}</span>
                </div>
            </div>
            <div className="border-t my-4"></div>
            <div className="flex justify-between items-center font-bold text-lg">
                <span className="text-gray-800">Total Estimate</span>
                <span className="text-blue-600">{budget.total}</span>
            </div>
        </div>
    );
};
