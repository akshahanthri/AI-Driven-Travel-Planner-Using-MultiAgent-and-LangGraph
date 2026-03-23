
import React from 'react';
import type { TravelPlan, TripDetails } from '../types';
import { ItineraryCard } from './ItineraryCard';
import { WeatherCard } from './WeatherCard';
import { BudgetCard } from './BudgetCard';
import { PackingListCard } from './PackingListCard';
import { ActivitiesCard } from './ActivitiesCard';
import { AmenitiesCard } from './AmenitiesCard';
import { Bot, Compass, Save, Download, Share2, Check } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { compressToURI } from '../utils/compression';


interface ResultsDisplayProps {
    travelPlan: TravelPlan | null;
    isLoading: boolean;
    error: string | null;
    onSave: () => void;
    isSaved: boolean;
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


export const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ travelPlan, isLoading, error, onSave, isSaved, tripDetails }) => {
    
    const handleExportPDF = () => {
        const input = document.getElementById('travel-plan-content');
        if (!input || !tripDetails) {
            alert("Could not find travel plan content to export.");
            return;
        };

        const spinner = document.createElement('div');
        spinner.innerHTML = `
            <div style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); z-index: 1000; display: flex; align-items: center; justify-content: center; color: white; font-size: 1.2rem;">
                Generating PDF...
            </div>
        `;
        document.body.appendChild(spinner);

        // Give images time to load before capturing
        setTimeout(() => {
            html2canvas(input, { scale: 2, useCORS: true, allowTaint: true, logging: false }).then(canvas => {
                const imgData = canvas.toDataURL('image/png');
                const pdf = new jsPDF('p', 'mm', 'a4');
                const pdfWidth = pdf.internal.pageSize.getWidth();
                const imgWidth = canvas.width;
                const imgHeight = canvas.height;
                const ratio = imgWidth / imgHeight;
                const pdfHeight = pdfWidth / ratio;
                
                let heightLeft = imgHeight;
                let position = 0;

                pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, pdfHeight);
                heightLeft -= imgHeight;

                // This logic is simplified for single-page high-res, but can be adapted for multi-page
                // by calculating page breaks and adding new pages. For now, we'll fit it to one page.

                pdf.save(`Travel_Plan_${tripDetails.destination.replace(/ /g, '_')}.pdf`);
                document.body.removeChild(spinner);
            }).catch(err => {
                 console.error("Error generating PDF:", err);
                 alert("Sorry, we couldn't generate the PDF. Please try again.");
                 document.body.removeChild(spinner);
            });
        }, 500);
    };

    const handleShare = () => {
        if (!travelPlan || !tripDetails) return;
        const dataToCompress = { travelPlan, tripDetails };
        const compressedData = compressToURI(dataToCompress);
        if(!compressedData) {
            alert("Could not generate a shareable link.");
            return;
        }

        const url = `${window.location.origin}${window.location.pathname}#plan=${compressedData}`;
        
        navigator.clipboard.writeText(url).then(() => {
            alert("Shareable link copied to clipboard!");
        }, (err) => {
            console.error('Could not copy text: ', err);
            prompt("Please copy this link manually:", url);
        });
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
            <div className="bg-white p-4 rounded-xl shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-center sm:text-left">
                    <h2 className="text-2xl font-bold text-gray-800">Your Trip to {tripDetails?.destination}</h2>
                    <p className="text-gray-500">{tripDetails?.startDate} to {tripDetails?.endDate}</p>
                </div>
                <div className="flex items-center space-x-2 flex-shrink-0">
                    <button
                        onClick={onSave}
                        disabled={isSaved}
                        className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:bg-green-600 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                        aria-label={isSaved ? 'Trip Saved' : 'Save Trip'}
                    >
                        {isSaved ? <Check size={16} /> : <Save size={16} />}
                        <span className="hidden md:inline">{isSaved ? 'Saved' : 'Save Trip'}</span>
                    </button>
                    <button
                        onClick={handleExportPDF}
                        className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
                        aria-label="Export as PDF"
                    >
                        <Download size={16} />
                        <span className="hidden md:inline">Export PDF</span>
                    </button>
                    <button
                        onClick={handleShare}
                        className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
                        aria-label="Share trip"
                    >
                        <Share2 size={16} />
                        <span className="hidden md:inline">Share</span>
                    </button>
                </div>
            </div>

            <div id="travel-plan-content">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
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
