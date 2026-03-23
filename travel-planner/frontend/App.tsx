
import React, { useState, useCallback } from 'react';
import { PlannerForm } from './components/PlannerForm';
import { ResultsDisplay } from './components/ResultsDisplay';
import type { TripDetails, TravelPlan } from './types';
import { generateTravelPlan } from './services/geminiService';
import { PlaneTakeoff } from 'lucide-react';

const App: React.FC = () => {
    const [travelPlan, setTravelPlan] = useState<TravelPlan | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    // FIX: Add state for trip details and save status to pass to ResultsDisplay
    const [tripDetails, setTripDetails] = useState<TripDetails | null>(null);
    const [isSaved, setIsSaved] = useState<boolean>(false);

    const handlePlanRequest = useCallback(async (details: TripDetails) => {
        setIsLoading(true);
        setError(null);
        setTravelPlan(null);
        // FIX: Store trip details and reset save status for the new plan
        setTripDetails(details);
        setIsSaved(false);
        try {
            const plan = await generateTravelPlan(details);
            setTravelPlan(plan);
        } catch (err) {
            console.error("Error generating travel plan:", err);
            setError("We hit some turbulence! Our AI agents couldn't generate a plan. Please check your inputs or try again later.");
        } finally {
            setIsLoading(false);
        }
    }, []);

    // FIX: Add handler for saving the trip
    const handleSave = useCallback(() => {
        if (!travelPlan || !tripDetails) return;
        // This is a placeholder for a real save implementation
        console.log("Trip saved!", { tripDetails, travelPlan });
        setIsSaved(true);
    }, [travelPlan, tripDetails]);

    return (
        <div className="min-h-screen bg-gray-50 text-gray-900">
            <header 
                className="relative h-screen min-h-[700px] flex flex-col items-center justify-center text-white text-center p-4 overflow-hidden bg-center bg-cover"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')" }}
            >
                <div className="absolute inset-0 bg-black opacity-50 z-10"></div>
                
                <div className="relative z-20 flex flex-col items-center">
                    <div className="mb-4 bg-blue-500/80 p-3 rounded-full shadow-lg">
                        <PlaneTakeoff size={48} />
                    </div>
                    <h1 className="font-title text-6xl md:text-8xl" style={{textShadow: '3px 3px 6px rgba(0,0,0,0.5)'}}>
                        TripGenie
                    </h1>
                    <p className="mt-4 text-lg md:text-xl max-w-2xl" style={{textShadow: '1px 1px 4px rgba(0,0,0,0.7)'}}>
                        An AI-Driven travel planner that understands your vibe and designs journeys that feel personal. From discovery to itinerary, your adventures, reimagined through intelligence.
                    </p>
                </div>
                
                <div className="relative z-20 w-full max-w-4xl mt-12">
                     <PlannerForm onPlanRequest={handlePlanRequest} isLoading={isLoading} />
                </div>
            </header>

            <main className="py-16 px-4 sm:px-6 lg:px-8">
                 {/* FIX: Pass the missing props to ResultsDisplay to resolve the type error. */}
                 <ResultsDisplay 
                    travelPlan={travelPlan} 
                    isLoading={isLoading} 
                    error={error}
                    onSave={handleSave}
                    isSaved={isSaved}
                    tripDetails={tripDetails}
                />
            </main>

            <footer className="bg-gray-800 text-white text-center py-6">
                <p>&copy; {new Date().getFullYear()} AI-Driven Travel Planner. All rights reserved.</p>
            </footer>
        </div>
    );
};

export default App;
