"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Clock, Star, MapPin } from 'lucide-react';
import { YatraPackage } from '@/mock-data/packages';

export default function FeaturedPackages() {
    const [packages, setPackages] = useState<YatraPackage[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/api/packages')
            .then(res => res.json())
            .then(data => {
                setPackages(data);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return (
            <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="h-10 w-64 bg-zinc-800 dark:bg-zinc-800 rounded-lg animate-pulse mb-10"></div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="h-96 bg-zinc-900 dark:bg-zinc-900 rounded-2xl animate-pulse"></div>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <section className="py-24 bg-gradient-to-b from-background to-saffron-50/50 dark:to-zinc-950/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-saffron-600 to-gold-600 dark:from-saffron-400 dark:to-gold-400 mb-4">
                            Featured Spiritual Journeys
                        </h2>
                        <p className="text-zinc-200 text-lg max-w-2xl">
                            Handpicked pilgrimage packages for a divine and hassle-free experience.
                        </p>
                    </div>
                    <Link href="/packages" className="text-saffron-600 dark:text-saffron-400 font-medium hover:underline flex items-center gap-1 group">
                        View All Packages
                        <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 cursor-pointer">
                    {packages.map((pkg, index) => (
                        <Link key={pkg.id} href={`/packages/${pkg.id}`}>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="group h-full bg-zinc-950 dark:bg-zinc-900 rounded-3xl overflow-hidden shadow-xl shadow-saffron-100/50 dark:shadow-none border border-zinc-800 dark:border-saffron-900/30 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
                            >
                                {/* Image Header */}
                                <div className="relative h-60 overflow-hidden">
                                    <img
                                        src={pkg.image}
                                        alt={pkg.title}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                                    {/* Floating Tags */}
                                    <div className="absolute top-4 left-4 flex gap-2">
                                        <span className="px-3 py-1 bg-zinc-950/90 dark:bg-black/80 backdrop-blur-sm text-xs font-bold rounded-full text-saffron-600">
                                            {pkg.durationDays}D / {pkg.durationNights}N
                                        </span>
                                    </div>

                                    <div className="absolute bottom-4 left-4 right-4">
                                        <h3 className="text-xl font-bold text-white mb-1 shadow-black">{pkg.title}</h3>
                                        <div className="flex items-center text-saffron-200 text-sm font-medium">
                                            <MapPin className="w-3.5 h-3.5 mr-1" />
                                            {pkg.locationsCovered.length > 3
                                                ? `${pkg.locationsCovered.slice(0, 3).join(', ')} ...`
                                                : pkg.locationsCovered.join(', ')
                                            }
                                        </div>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-6 flex-grow flex flex-col justify-between">
                                    <p className="text-zinc-200 text-sm line-clamp-2 mb-6">
                                        {pkg.shortDescription}
                                    </p>

                                    <div>
                                        <div className="flex items-center justify-between py-4 border-t border-zinc-800 dark:border-saffron-900/50 mb-4">
                                            <div className="flex items-center gap-1.5 text-sm text-zinc-200">
                                                <Clock className="w-4 h-4 text-saffron-500" />
                                                <span>Daily Departures</span>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <Star className="w-4 h-4 fill-gold-500 text-gold-500" />
                                                <span className="font-bold text-white">{pkg.rating}</span>
                                                <span className="text-xs text-zinc-200">({pkg.totalReviews})</span>
                                            </div>
                                        </div>

                                        <div className="flex items-end justify-between">
                                            <div>
                                                <p className="text-xs text-zinc-200 font-medium uppercase tracking-wider mb-1">Starts From</p>
                                                <p className="text-2xl font-black text-white">
                                                    ₹{pkg.pricePerPerson.toLocaleString('en-IN')}
                                                </p>
                                            </div>
                                            <button className="px-5 py-2.5 bg-zinc-900 dark:bg-saffron-950/30 text-white dark:text-saffron-300 group-hover:bg-zinc-9000 group-hover:text-white rounded-xl font-semibold transition-colors">
                                                View Details
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </Link>
                    ))}
                </div>

            </div>
        </section>
    );
}
