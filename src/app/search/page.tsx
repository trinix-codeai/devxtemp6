"use client";

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { BusRoute } from '@/mock-data/buses';
import { locations } from '@/mock-data/locations';
import { Clock, Wifi, BatteryCharging, Shield, Droplets, MapPin, ChevronRight, Eye, Star } from 'lucide-react';
import { format } from 'date-fns';

function SearchResultsContent() {
    const searchParams = useSearchParams();
    const fromId = searchParams.get('from');
    const toId = searchParams.get('to');
    const dateStr = searchParams.get('date');
    const passengers = searchParams.get('passengers') || '1';

    const [buses, setBuses] = useState<BusRoute[]>([]);
    const [loading, setLoading] = useState(true);

    // Derived location names
    const fromLoc = locations.find(l => l.id === fromId)?.name || 'Origin';
    const toLoc = locations.find(l => l.id === toId)?.name || 'Destination';

    // Format Date for display
    const displayDate = dateStr ? format(new Date(dateStr), 'EEE, dd MMM yyyy') : 'Any Date';

    useEffect(() => {
        const fetchBuses = async () => {
            setLoading(true);
            try {
                const query = new URLSearchParams();
                if (fromId) query.set('from', fromId);
                if (toId) query.set('to', toId);
                if (dateStr) query.set('date', dateStr);

                const res = await fetch(`/api/search?${query.toString()}`);
                const data = await res.json();
                setBuses(data);
            } catch (error) {
                console.error("Failed to fetch buses:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchBuses();
    }, [fromId, toId, dateStr]);

    const renderAmenityIcon = (amenity: string) => {
        switch (amenity) {
            case 'wifi': return <div title="WiFi"><Wifi className="w-4 h-4" /></div>;
            case 'charging_point': return <div title="Charging Point"><BatteryCharging className="w-4 h-4" /></div>;
            case 'water_bottle': return <div title="Water Bottle"><Droplets className="w-4 h-4" /></div>;
            case 'cctv': case 'tracking': return <div title="Tracking/CCTV"><Shield className="w-4 h-4" /></div>;
            default: return null;
        }
    };

    return (
        <div className="bg-zinc-900 dark:bg-zinc-950 min-h-screen py-8">

            {/* Search Header Summary */}
            <div className="bg-gradient-to-r from-saffron-600 to-gold-500 text-white py-6 mb-8 shadow-md">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-3 text-xl font-bold">
                        <span>{fromLoc}</span>
                        <ChevronRight className="w-5 h-5 opacity-70" />
                        <span>{toLoc}</span>
                    </div>
                    <div className="flex gap-4 text-sm font-medium bg-black/20 px-4 py-2 rounded-xl backdrop-blur-sm">
                        <span>Date: {displayDate}</span>
                        <span className="opacity-50">•</span>
                        <span>People: {passengers}</span>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row gap-8">

                {/* Sidebar Filters (Mocked purely visual for now) */}
                <aside className="w-full lg:w-64 flex-shrink-0">
                    <div className="bg-zinc-950 dark:bg-zinc-900 rounded-2xl p-5 border border-zinc-800 dark:border-zinc-800 sticky top-28 shadow-sm">
                        <h3 className="font-bold text-lg border-b border-zinc-800 dark:border-zinc-800 pb-3 mb-4 uppercase tracking-wider text-white dark:text-saffron-400">
                            Filters
                        </h3>

                        <div className="space-y-6">
                            <div>
                                <h4 className="font-semibold text-sm mb-3 text-white">Bus Type</h4>
                                <div className="space-y-2">
                                    <label className="flex items-center gap-2 text-sm text-zinc-200 cursor-pointer">
                                        <input type="checkbox" className="rounded text-saffron-500 focus:ring-saffron-500" /> A/C
                                    </label>
                                    <label className="flex items-center gap-2 text-sm text-zinc-200 cursor-pointer">
                                        <input type="checkbox" className="rounded text-saffron-500 focus:ring-saffron-500" /> Non A/C
                                    </label>
                                    <label className="flex items-center gap-2 text-sm text-zinc-200 cursor-pointer">
                                        <input type="checkbox" className="rounded text-saffron-500 focus:ring-saffron-500" /> Sleeper
                                    </label>
                                </div>
                            </div>

                            <div>
                                <h4 className="font-semibold text-sm mb-3 text-white">Departure Time</h4>
                                <div className="space-y-2 text-sm text-zinc-200">
                                    <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-zinc-900 dark:hover:bg-zinc-800 transition-colors">Morning (6 AM - 12 PM)</button>
                                    <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-zinc-900 dark:hover:bg-zinc-800 transition-colors">Afternoon (12 PM - 6 PM)</button>
                                    <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-zinc-900 dark:hover:bg-zinc-800 transition-colors">Evening (6 PM - 12 AM)</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </aside>

                {/* Results List */}
                <main className="flex-1 space-y-4">
                    {loading ? (
                        <div className="space-y-4">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="h-48 bg-zinc-950 dark:bg-zinc-900 rounded-2xl border border-zinc-800 dark:border-zinc-800 animate-pulse"></div>
                            ))}
                        </div>
                    ) : buses.length === 0 ? (
                        <div className="bg-zinc-950 dark:bg-zinc-900 rounded-2xl p-12 text-center border border-zinc-800 dark:border-zinc-800">
                            <div className="w-20 h-20 bg-zinc-900 dark:bg-zinc-800 rounded-full flex items-center justify-center mx-auto mb-4">
                                <MapPin className="w-8 h-8 text-saffron-300" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">No Buses Found</h3>
                            <p className="text-zinc-200">Try changing your travel dates or modifying your search route.</p>
                        </div>
                    ) : (
                        buses.map(bus => (
                            <div key={bus.id} className="bg-zinc-950 dark:bg-zinc-900 rounded-2xl hover:shadow-xl transition-shadow border border-zinc-800 dark:border-zinc-800 overflow-hidden flex flex-col md:flex-row">

                                {/* Main Content */}
                                <div className="p-5 md:p-6 flex-1 flex flex-col justify-between">
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <h3 className="text-lg font-bold text-white flex items-center gap-2">
                                                {bus.operatorName}
                                                <span className="flex items-center gap-1 text-xs px-2 py-0.5 bg-zinc-900 text-green-700 dark:bg-green-900/30 dark:text-green-400 rounded border border-green-200 dark:border-green-800">
                                                    <Star className="w-3 h-3 fill-current" /> {bus.rating}
                                                </span>
                                            </h3>
                                            <p className="text-sm text-zinc-200">{bus.busType}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between py-4 border-y border-dashed border-zinc-700 dark:border-zinc-800 my-2">
                                        <div className="text-center">
                                            <p className="text-xl font-bold text-white">{format(new Date(bus.departureTime), 'HH:mm')}</p>
                                            <p className="text-xs text-zinc-200 uppercase">{fromLoc}</p>
                                        </div>

                                        <div className="flex-1 flex flex-col items-center px-4">
                                            <span className="text-xs text-zinc-200 font-medium bg-zinc-900 dark:bg-zinc-800 px-3 py-1 rounded-full mb-1">
                                                {bus.duration}
                                            </span>
                                            <div className="w-full relative flex items-center justify-center">
                                                <div className="h-[2px] w-full bg-saffron-200 dark:bg-zinc-800 absolute"></div>
                                                <div className="w-2 h-2 rounded-full bg-saffron-400 z-10 -ml-1"></div>
                                                <div className="w-2 h-2 rounded-full bg-saffron-400 z-10 absolute right-0 -mr-1"></div>
                                            </div>
                                        </div>

                                        <div className="text-center">
                                            <p className="text-xl font-bold text-white">{format(new Date(bus.arrivalTime), 'HH:mm')}</p>
                                            <p className="text-xs text-zinc-200 uppercase">{toLoc}</p>
                                            <p className="text-[10px] text-saffron-600 dark:text-saffron-500">{format(new Date(bus.arrivalTime), 'dd MMM')}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4 text-zinc-200 mt-2">
                                        {bus.amenities.map((amenity, idx) => (
                                            <div key={idx} className="flex items-center">
                                                {renderAmenityIcon(amenity)}
                                            </div>
                                        ))}
                                        <span className="text-xs cursor-pointer hover:text-saffron-600 dark:hover:text-saffron-400 ml-auto flex items-center gap-1">
                                            <Eye className="w-3 h-3" /> Policies & Photos
                                        </span>
                                    </div>
                                </div>

                                {/* Price and Action */}
                                <div className="bg-zinc-900/50 dark:bg-zinc-950/50 p-6 md:w-64 border-t md:border-t-0 md:border-l border-zinc-800 dark:border-zinc-800 flex flex-col justify-center items-center md:items-end text-center md:text-right">
                                    <p className="text-xs text-zinc-200 mb-1 uppercase tracking-wide">Starting from</p>
                                    <p className="text-3xl font-black text-white mb-4 font-mono">₹{bus.priceStart}</p>
                                    <p className="text-sm font-medium text-green-600 dark:text-green-500 mb-4 bg-zinc-900 dark:bg-green-900/20 px-3 py-1 rounded-full">
                                        {bus.availableSeats} Seats left
                                    </p>
                                    <button className="w-full py-3 bg-gradient-to-r from-saffron-600 to-gold-500 hover:from-saffron-500 hover:to-gold-400 text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all">
                                        Select Seats
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </main>

            </div>
        </div>
    );
}

export default function SearchPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-zinc-900 dark:bg-zinc-950 pt-20 text-center">Loading search results...</div>}>
            <SearchResultsContent />
        </Suspense>
    );
}
