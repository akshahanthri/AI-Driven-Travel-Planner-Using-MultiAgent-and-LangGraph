
import React from 'react';
import { TravelPlan, TripDetails } from '../types';
import { ItineraryCard } from './ItineraryCard';
import { WeatherCard } from './WeatherCard';
import { BudgetCard } from './BudgetCard';
import { PackingListCard } from './PackingListCard';
import { ActivitiesCard } from './ActivitiesCard';
import { AmenitiesCard } from './AmenitiesCard';
import { Bot, Compass, Download } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

interface ResultsDisplayProps {
    travelPlan: TravelPlan | null;
    isLoading: boolean;
    error: string | null;
    tripDetails: TripDetails | null;
}

const LoadingSpinner: React.FC = () => (
    <div className="text-center py-20">
        <div className="animate-pulse flex flex-col items-center">
            <Compass size={64} className="text-blue-500 mb-4 animate-spin-slow" />
            <h2 className="text-2xl font-bold text-gray-700">Our AI Agents Are On The Case!</h2>
            <p className="text-gray-500 mt-2">Crafting your personalized itinerary, checking the weather, and finding the best spots...</p>
        </div>
    </div>
);

const InitialState: React.FC = () => (
     <div className="text-center py-20 bg-gray-100 rounded-lg">
        <Bot size={64} className="text-blue-500 mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-gray-800">Your Adventure Awaits</h2>
        <p className="text-gray-600 mt-2 max-w-xl mx-auto">Fill out the details above to let our AI agents create a personalized travel plan just for you.</p>
    </div>
);


export const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ travelPlan, isLoading, error, tripDetails }) => {
    const handleExportPDF = async () => {
        const input = document.getElementById('travel-plan-content');
        if (!input || !tripDetails) {
            alert("Could not find travel plan content to export.");
            return;
        }

        const spinner = document.createElement('div');
        spinner.className = "fixed inset-0 bg-black/50 z-[9999] flex items-center justify-center text-white text-xl font-bold";
        spinner.innerHTML = "Generating PDF...";
        document.body.appendChild(spinner);

        try {
            const canvas = await html2canvas(input, {
                scale: 2,
                useCORS: true,
                allowTaint: true,
                logging: false,
                windowWidth: input.scrollWidth,
                windowHeight: input.scrollHeight
            });

            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF('p', 'mm', 'a4');
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = pdf.internal.pageSize.getHeight();
            
            const imgWidth = canvas.width;
            const imgHeight = canvas.height;
            const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
            
            const finalWidth = imgWidth * ratio;
            const finalHeight = imgHeight * ratio;

            // Simple one-page fit for now, can be expanded to multi-page if content is very long
            pdf.addImage(imgData, 'PNG', (pdfWidth - finalWidth) / 2, 0, finalWidth, finalHeight);
            
            pdf.save(`Travel_Plan_${tripDetails.destination.replace(/\s+/g, '_')}.pdf`);
        } catch (err) {
            console.error("Error generating PDF:", err);
            alert("Sorry, we couldn't generate the PDF. Please try again.");
        } finally {
            document.body.removeChild(spinner);
        }
    };

    if (isLoading) {
        return <LoadingSpinner />;
    }

    if (error) {
        return <div className="text-center py-20 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg" role="alert">{error}</div>;
    }

    if (!travelPlan) {
        return <InitialState />;
    }

    return (
        <div className="max-w-7xl mx-auto space-y-8">
            <div className="flex justify-between items-center bg-white p-6 rounded-xl shadow-md">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800">Your Trip to {tripDetails?.destination}</h2>
                    <p className="text-gray-500">{tripDetails?.startDate} to {tripDetails?.endDate}</p>
                </div>
                <button
                    onClick={handleExportPDF}
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-all shadow-lg hover:shadow-xl active:scale-95"
                >
                    <Download size={20} />
                    Export to PDF
                </button>
            </div>

            <div id="travel-plan-content" className="space-y-12 p-4 bg-gray-50 rounded-xl">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2">
                        <ItineraryCard itinerary={travelPlan.itinerary} />
                    </div>
                    <div className="space-y-8">
                        <WeatherCard weather={travelPlan.weather} />
                        <BudgetCard budget={travelPlan.budget} />
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                     <PackingListCard packingList={travelPlan.packingList} />
                     <ActivitiesCard activities={travelPlan.activities} />
                     <AmenitiesCard amenities={travelPlan.amenities} />
                </div>
            </div>
        </div>
    );
};
