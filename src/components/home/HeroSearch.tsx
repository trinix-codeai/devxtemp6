"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, MapPin, Calendar, Users } from 'lucide-react';
import { locations } from '@/mock-data/locations';
import { motion } from 'framer-motion';

export default function HeroSearch() {
    const router = useRouter();
    const [from, setFrom] = useState('');
    const [to, setTo] = useState('');
    const [date, setDate] = useState('');
    const [passengers, setPassengers] = useState('1');

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (from && to && date) {
            router.push(`/search?from=${from}&to=${to}&date=${date}&passengers=${passengers}`);
        }
    };

    return (
        <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden min-h-[600px] flex items-center justify-center">
            {/* Background Image & Overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src="/images/packages/hero_landscape.png"
                    alt="Kedarnath Temple"
                    className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-black/50 bg-gradient-to-b from-black/60 via-black/40 to-background dark:to-background"></div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-center mb-10"
                >
                    <span className="inline-block py-1 px-3 rounded-full bg-zinc-9000/20 text-saffron-300 backdrop-blur-sm border border-saffron-500/30 text-sm font-medium tracking-wider uppercase mb-4">
                        Divine Journeys Await
                    </span>
                    <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-white tracking-tight mb-6 drop-shadow-lg">
                        Book Your <br className="hidden md:block" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-saffron-400 to-gold-400">
                            Spiritual Pilgrimage
                        </span>
                    </h1>
                    <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-saffron-50 drop-shadow-md">
                        Premium buses, VIP Darshan, and curated Yatra packages. Your journey to inner peace begins here.
                    </p>
                </motion.div>

                {/* Search Form - Redbus Style */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    className="max-w-5xl mx-auto"
                >
                    <div className="bg-zinc-950 dark:bg-zinc-900 rounded-2xl shadow-2xl shadow-saffron-500/10 p-4 md:p-6 border border-zinc-800 dark:border-saffron-900/30">
                        <form onSubmit={handleSearch} className="flex flex-col md:flex-row items-center gap-4">

                            {/* From */}
                            <div className="flex-1 w-full relative group">
                                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-zinc-200 group-focus-within:text-saffron-600 transition-colors">
                                    <MapPin className="h-5 w-5" />
                                </div>
                                <select
                                    required
                                    value={from}
                                    onChange={(e) => setFrom(e.target.value)}
                                    className="w-full h-14 pl-12 pr-4 bg-zinc-900/50 dark:bg-black/50 border border-zinc-700 dark:border-saffron-900/50 rounded-xl focus:ring-2 focus:ring-saffron-500 focus:border-transparent transition-all appearance-none cursor-pointer text-white dark:text-zinc-100"
                                >
                                    <option value="" disabled>Leaving from...</option>
                                    {locations.filter(l => l.type === 'city').map(loc => (
                                        <option key={loc.id} value={loc.id}>{loc.name}, {loc.state}</option>
                                    ))}
                                </select>
                                <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-zinc-200">
                                    <span className="text-xs font-medium">CITY</span>
                                </div>
                            </div>

                            {/* To */}
                            <div className="flex-1 w-full relative group">
                                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-zinc-200 group-focus-within:text-saffron-600 transition-colors">
                                    <MapPin className="h-5 w-5 text-saffron-500" />
                                </div>
                                <select
                                    required
                                    value={to}
                                    onChange={(e) => setTo(e.target.value)}
                                    className="w-full h-14 pl-12 pr-4 bg-zinc-900/50 dark:bg-black/50 border border-zinc-700 dark:border-saffron-900/50 rounded-xl focus:ring-2 focus:ring-saffron-500 focus:border-transparent transition-all appearance-none cursor-pointer font-medium text-white dark:text-zinc-100"
                                >
                                    <option value="" disabled>Going to...</option>
                                    {locations.map(loc => (
                                        <option key={loc.id} value={loc.id}>
                                            {loc.name} {loc.type === 'temple' ? '🛕' : ''}
                                        </option>
                                    ))}
                                </select>
                                <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-zinc-200">
                                    <span className="text-xs font-medium">DEST</span>
                                </div>
                            </div>

                            {/* Date */}
                            <div className="w-full md:w-48 relative group">
                                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-zinc-200 group-focus-within:text-saffron-600 transition-colors">
                                    <Calendar className="h-5 w-5" />
                                </div>
                                <input
                                    type="date"
                                    required
                                    value={date}
                                    onChange={(e) => setDate(e.target.value)}
                                    min={new Date().toISOString().split('T')[0]}
                                    className="w-full h-14 pl-12 pr-4 bg-zinc-900/50 dark:bg-black/50 border border-zinc-700 dark:border-saffron-900/50 rounded-xl focus:ring-2 focus:ring-saffron-500 focus:border-transparent transition-all text-white dark:text-zinc-100 [&::-webkit-calendar-picker-indicator]:dark:invert [&::-webkit-calendar-picker-indicator]:cursor-pointer"
                                />
                            </div>

                            {/* Passengers */}
                            <div className="w-full md:w-32 relative group">
                                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-zinc-200 group-focus-within:text-saffron-600 transition-colors">
                                    <Users className="h-5 w-5" />
                                </div>
                                <select
                                    value={passengers}
                                    onChange={(e) => setPassengers(e.target.value)}
                                    className="w-full h-14 pl-12 pr-4 bg-zinc-900/50 dark:bg-black/50 border border-zinc-700 dark:border-saffron-900/50 rounded-xl focus:ring-2 focus:ring-saffron-500 focus:border-transparent transition-all appearance-none cursor-pointer text-white dark:text-zinc-100"
                                >
                                    {[1, 2, 3, 4, 5, 6].map(num => (
                                        <option key={num} value={num}>{num} People</option>
                                    ))}
                                </select>
                            </div>

                            {/* Search Button */}
                            <button
                                type="submit"
                                className="w-full md:w-auto h-14 px-8 bg-gradient-to-r from-saffron-600 to-gold-500 hover:from-saffron-500 hover:to-gold-400 text-white rounded-xl font-bold shadow-lg shadow-saffron-600/30 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                            >
                                <Search className="w-5 h-5" />
                                <span>Search</span>
                            </button>

                        </form>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
