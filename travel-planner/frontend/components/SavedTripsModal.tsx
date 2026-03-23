
import React from 'react';
import type { SavedPlan } from '../types';
import { X, Trash2, DownloadCloud } from 'lucide-react';

interface SavedTripsModalProps {
    isOpen: boolean;
    onClose: () => void;
    plans: SavedPlan[];
    onLoad: (plan: SavedPlan) => void;
    onDelete: (planId: string) => void;
}

export const SavedTripsModal: React.FC<SavedTripsModalProps> = ({ isOpen, onClose, plans, onLoad, onDelete }) => {
    if (!isOpen) return null;

    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4" 
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-labelledby="saved-trips-title"
        >
            <div 
                className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[80vh] flex flex-col" 
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex justify-between items-center p-4 border-b">
                    <h2 id="saved-trips-title" className="text-xl font-bold text-gray-800">My Saved Trips</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-800" aria-label="Close modal">
                        <X size={24} />
                    </button>
                </div>
                <div className="overflow-y-auto p-6 space-y-4">
                    {plans.length === 0 ? (
                        <p className="text-center text-gray-500 py-8">You haven't saved any trips yet.</p>
                    ) : (
                        plans.map(plan => (
                            <div key={plan.id} className="border rounded-lg p-4 flex flex-col sm:flex-row justify-between sm:items-center gap-4 hover:bg-gray-50 transition-colors">
                                <div className="flex-grow">
                                    <h3 className="font-semibold text-lg text-gray-900">{plan.name}</h3>
                                    <p className="text-sm text-gray-500">
                                        Saved on {new Date(plan.createdAt).toLocaleDateString()}
                                    </p>
                                    <p className="text-sm text-gray-500">
                                       Dates: {plan.tripDetails.startDate} to {plan.tripDetails.endDate}
                                    </p>
                                </div>
                                <div className="flex items-center space-x-2 flex-shrink-0">
                                    <button
                                        onClick={() => onLoad(plan)}
                                        className="p-2 text-blue-600 bg-blue-100 hover:bg-blue-200 rounded-md transition-colors"
                                        title="Load Trip"
                                        aria-label={`Load trip to ${plan.tripDetails.destination}`}
                                    >
                                        <DownloadCloud size={18} />
                                    </button>
                                    <button
                                        onClick={() => onDelete(plan.id)}
                                        className="p-2 text-red-600 bg-red-100 hover:bg-red-200 rounded-md transition-colors"
                                        title="Delete Trip"
                                        aria-label={`Delete trip to ${plan.tripDetails.destination}`}
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};
