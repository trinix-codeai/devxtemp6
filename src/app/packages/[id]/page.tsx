"use client";

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { YatraPackage } from '@/mock-data/packages';
import { Clock, Star, MapPin, CheckCircle2, ChevronRight, Calendar, Users, Phone } from 'lucide-react';
import { motion } from 'framer-motion';

export default function PackageDetailsPage() {
    const params = useParams();
    const id = params.id as string;
    const [pkg, setPkg] = useState<YatraPackage | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`/api/packages?id=${id}`)
            .then(res => res.json())
            .then(data => {
                setPkg(data);
                setLoading(false);
            });
    }, [id]);

    if (loading) {
        return <div className="min-h-screen pt-32 pb-20 text-center text-xl animate-pulse text-saffron-600">Loading Divine Experience...</div>;
    }

    if (!pkg) {
        return <div className="min-h-screen pt-32 pb-20 text-center text-xl text-red-500">Package not found</div>;
    }

    return (
        <div className="bg-zinc-900 dark:bg-zinc-950 min-h-screen">

            {/* Hero Header */}
            <div className="relative h-[60vh] min-h-[500px] w-full">
                <img
                    src={pkg.image}
                    alt={pkg.title}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/10"></div>

                <div className="absolute bottom-0 left-0 right-0 p-8 lg:p-16 max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="flex flex-wrap gap-2 mb-4">
                            <span className="bg-saffron-600 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                                {pkg.durationDays} Days / {pkg.durationNights} Nights
                            </span>
                            <span className="bg-zinc-950/20 backdrop-blur-md text-white px-3 py-1 rounded-full text-sm font-medium border border-white/30 flex items-center gap-1">
                                <Star className="w-3.5 h-3.5 fill-gold-400 text-gold-400" />
                                {pkg.rating} ({pkg.totalReviews} Reviews)
                            </span>
                        </div>
                        <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-white mb-4 drop-shadow-lg tracking-tight">
                            {pkg.title}
                        </h1>
                        <p className="text-lg md:text-xl text-zinc-300 max-w-2xl font-medium tracking-wide">
                            {pkg.shortDescription}
                        </p>
                    </motion.div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col lg:flex-row gap-12">

                {/* Main Content */}
                <div className="flex-1 space-y-12">

                    {/* Overview */}
                    <section>
                        <h2 className="text-2xl font-bold border-l-4 border-saffron-500 pl-4 mb-6">Trip Overview</h2>
                        <div className="flex flex-wrap gap-6 text-sm">
                            <div className="flex items-center gap-3 bg-zinc-950 dark:bg-zinc-900 p-4 rounded-xl border border-zinc-800 dark:border-zinc-800 shadow-sm flex-1 min-w-[200px]">
                                <Clock className="w-8 h-8 text-saffron-500" />
                                <div>
                                    <p className="text-zinc-200 uppercase text-xs font-bold tracking-wider mb-1">Duration</p>
                                    <p className="font-semibold text-base">{pkg.durationDays}D / {pkg.durationNights}N</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 bg-zinc-950 dark:bg-zinc-900 p-4 rounded-xl border border-zinc-800 dark:border-zinc-800 shadow-sm flex-1 min-w-[200px]">
                                <MapPin className="w-8 h-8 text-saffron-500" />
                                <div>
                                    <p className="text-zinc-200 uppercase text-xs font-bold tracking-wider mb-1">Cities Covered</p>
                                    <p className="font-semibold text-base">{pkg.locationsCovered.length} Locations</p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Inclusions */}
                    <section>
                        <h2 className="text-2xl font-bold border-l-4 border-saffron-500 pl-4 mb-6">What's Included</h2>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {pkg.inclusions.map((inc, i) => (
                                <div key={i} className="flex items-center gap-2 p-3 bg-zinc-900/50 dark:bg-green-950/20 text-green-700 dark:text-green-400 rounded-lg border border-green-100 dark:border-green-900/50">
                                    <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                                    <span className="font-medium capitalize">{inc}</span>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Itinerary */}
                    <section>
                        <h2 className="text-2xl font-bold border-l-4 border-saffron-500 pl-4 mb-6">Detailed Itinerary</h2>
                        <div className="space-y-6 relative before:absolute before:inset-0 before:ml-4 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-saffron-200 before:to-saffron-50 dark:before:from-zinc-800 dark:before:to-zinc-950">

                            {pkg.itinerary.map((day, i) => (
                                <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                                    <div className="flex items-center justify-center w-8 h-8 rounded-full border-4 border-white dark:border-zinc-950 bg-zinc-9000 text-white font-bold text-xs shadow-md shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 transition-transform group-hover:scale-125">
                                        {day.day}
                                    </div>

                                    <div className="w-[calc(100%-3rem)] md:w-[calc(50%-2.5rem)] pl-4 md:pl-0">
                                        <div className="p-6 bg-zinc-950 dark:bg-zinc-900 rounded-2xl border border-zinc-800 dark:border-zinc-800 shadow-sm hover:shadow-md transition-shadow group-hover:border-saffron-300 dark:group-hover:border-saffron-700">
                                            <h3 className="font-bold text-lg mb-2 text-white group-hover:text-saffron-600 dark:group-hover:text-saffron-400 transition-colors">
                                                Day {day.day}: {day.title}
                                            </h3>
                                            <p className="text-zinc-200 text-sm leading-relaxed">{day.description}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}

                        </div>
                    </section>

                </div>

                {/* Sidebar Booking Card */}
                <aside className="w-full lg:w-96 flex-shrink-0">
                    <div className="bg-zinc-950 dark:bg-zinc-900 rounded-3xl p-8 border border-zinc-700 dark:border-zinc-800 shadow-xl shadow-saffron-500/5 sticky top-28">
                        <div className="text-center pb-6 border-b border-zinc-800 dark:border-zinc-800 mb-6">
                            <p className="text-xs font-bold uppercase tracking-widest text-zinc-200 mb-2">Package Price</p>
                            <div className="flex items-end justify-center gap-1">
                                <span className="text-2xl text-zinc-200 font-medium pb-2">₹</span>
                                <span className="text-5xl font-black bg-clip-text text-transparent bg-gradient-to-br from-zinc-800 to-zinc-500 dark:from-white dark:to-zinc-400 tracking-tighter">
                                    {pkg.pricePerPerson.toLocaleString('en-IN')}
                                </span>
                            </div>
                            <p className="text-sm text-saffron-600 dark:text-saffron-400 font-medium mt-1">Per Person (Taxes included)</p>
                        </div>

                        <form className="space-y-4 mb-6">
                            <div>
                                <label className="block text-sm font-semibold mb-2">Select Start Date</label>
                                <div className="relative">
                                    <Calendar className="absolute left-3 top-3 w-5 h-5 text-zinc-200" />
                                    <input type="date" className="w-full pl-10 pr-4 py-3 bg-zinc-900 dark:bg-zinc-950 border border-zinc-700 dark:border-zinc-800 rounded-xl focus:ring-2 focus:ring-saffron-500 focus:border-transparent outline-none transition-all text-white dark:text-zinc-100 [&::-webkit-calendar-picker-indicator]:dark:invert [&::-webkit-calendar-picker-indicator]:cursor-pointer" />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold mb-2">Travelers</label>
                                <div className="relative">
                                    <Users className="absolute left-3 top-3 w-5 h-5 text-zinc-200" />
                                    <select className="w-full pl-10 pr-4 py-3 bg-zinc-900 dark:bg-zinc-950 border border-zinc-700 dark:border-zinc-800 rounded-xl focus:ring-2 focus:ring-saffron-500 focus:border-transparent outline-none transition-all appearance-none cursor-pointer text-white dark:text-zinc-100">
                                        {[1, 2, 3, 4, 5, 6].map(n => (
                                            <option key={n} value={n}>{n} Person(s)</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="pt-4">
                                <button type="button" className="w-full py-4 bg-gradient-to-r from-saffron-600 to-gold-500 hover:from-saffron-500 hover:to-gold-400 text-white font-bold text-lg rounded-xl shadow-lg shadow-saffron-500/30 hover:shadow-xl hover:-translate-y-1 transition-all flex items-center justify-center gap-2">
                                    Proceed to Book <ChevronRight className="w-5 h-5" />
                                </button>
                            </div>
                        </form>

                        <div className="flex items-center justify-center gap-2 text-sm text-zinc-200">
                            <Phone className="w-4 h-4" />
                            <span>Need help? Call <strong className="text-white">1800-123-4567</strong></span>
                        </div>
                    </div>
                </aside>

            </div>
        </div>
    );
}
