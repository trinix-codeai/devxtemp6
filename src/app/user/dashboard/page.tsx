"use client";

import { useState } from 'react';
import { User, History, Settings, LogOut, Ticket, Star, ChevronRight } from 'lucide-react';
import Link from 'next/link';

export default function UserDashboard() {
    const [activeTab, setActiveTab] = useState<'bookings' | 'profile'>('bookings');

    // Dummy past bookings
    const bookings = [
        {
            id: 'BKG-872391',
            type: 'yatra',
            title: 'Complete Char Dham Yatra',
            date: 'May 12, 2026',
            status: 'upcoming',
            amount: 24999,
        },
        {
            id: 'BKG-192837',
            type: 'bus',
            title: 'Delhi to Haridwar',
            date: 'April 05, 2026',
            status: 'completed',
            amount: 850,
            operator: 'Krishna Travels'
        }
    ];

    return (
        <div className="bg-zinc-900 dark:bg-zinc-950 min-h-screen py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="flex flex-col md:flex-row gap-8">

                    {/* Sidebar */}
                    <aside className="w-full md:w-72 flex-shrink-0">
                        <div className="bg-zinc-950 dark:bg-zinc-900 rounded-3xl p-6 border border-zinc-800 dark:border-zinc-800 shadow-sm">
                            <div className="flex items-center gap-4 mb-8">
                                <div className="w-16 h-16 bg-zinc-800 dark:bg-saffron-900/30 text-saffron-600 dark:text-saffron-400 rounded-full flex items-center justify-center text-2xl font-bold">
                                    A
                                </div>
                                <div>
                                    <h2 className="font-bold text-lg">Arjun Kumar</h2>
                                    <p className="text-sm text-zinc-200">+91 98765 43210</p>
                                </div>
                            </div>

                            <nav className="space-y-2">
                                <button
                                    onClick={() => setActiveTab('bookings')}
                                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${activeTab === 'bookings' ? 'bg-zinc-900 dark:bg-zinc-800 text-saffron-600 dark:text-saffron-400 font-semibold' : 'hover:bg-zinc-900 dark:hover:bg-zinc-800/50 text-zinc-200'}`}
                                >
                                    <History className="w-5 h-5" /> My Bookings
                                </button>
                                <button
                                    onClick={() => setActiveTab('profile')}
                                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${activeTab === 'profile' ? 'bg-zinc-900 dark:bg-zinc-800 text-saffron-600 dark:text-saffron-400 font-semibold' : 'hover:bg-zinc-900 dark:hover:bg-zinc-800/50 text-zinc-200'}`}
                                >
                                    <User className="w-5 h-5" /> Profile Settings
                                </button>
                                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-zinc-900 dark:hover:bg-zinc-800/50 text-zinc-200 transition-colors">
                                    <Star className="w-5 h-5" /> My Reviews
                                </button>
                                <div className="pt-4 mt-4 border-t border-zinc-100 dark:border-zinc-800">
                                    <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-red-50 dark:hover:bg-red-950/30 text-red-500 transition-colors">
                                        <LogOut className="w-5 h-5" /> Logout
                                    </button>
                                </div>
                            </nav>
                        </div>
                    </aside>

                    {/* Main Content Area */}
                    <main className="flex-1">
                        <div className="bg-zinc-950 dark:bg-zinc-900 rounded-3xl p-6 md:p-8 border border-zinc-800 dark:border-zinc-800 shadow-sm min-h-[500px]">

                            {activeTab === 'bookings' && (
                                <div>
                                    <h2 className="text-2xl font-bold mb-6">My Bookings</h2>

                                    <div className="space-y-4">
                                        {bookings.map((booking) => (
                                            <div key={booking.id} className="p-5 border border-zinc-200 dark:border-zinc-800 rounded-2xl hover:border-saffron-300 dark:hover:border-saffron-700 transition-colors flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                                                <div className="flex items-start gap-4">
                                                    <div className={`p-3 rounded-xl ${booking.type === 'yatra' ? 'bg-purple-50 dark:bg-purple-950/30 text-purple-600' : 'bg-blue-50 dark:bg-blue-950/30 text-blue-600'}`}>
                                                        {booking.type === 'yatra' ? <Star className="w-6 h-6" /> : <Ticket className="w-6 h-6" />}
                                                    </div>
                                                    <div>
                                                        <div className="flex items-center gap-2 mb-1">
                                                            <span className="text-xs font-semibold text-zinc-200 tracking-wider uppercase">{booking.id}</span>
                                                            <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${booking.status === 'upcoming'
                                                                    ? 'bg-zinc-800 text-white dark:bg-saffron-900/30 dark:text-saffron-400'
                                                                    : 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                                                                }`}>
                                                                {booking.status}
                                                            </span>
                                                        </div>
                                                        <h3 className="font-bold text-lg text-white">{booking.title}</h3>
                                                        <p className="text-sm text-zinc-200">{booking.date} {booking.operator ? `• ${booking.operator}` : ''}</p>
                                                    </div>
                                                </div>
                                                <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto mt-2 sm:mt-0">
                                                    <p className="font-bold text-lg">₹{booking.amount.toLocaleString('en-IN')}</p>
                                                    <Link href={`#`} className="text-sm text-saffron-600 dark:text-saffron-400 font-medium hover:underline flex items-center">
                                                        View Details <ChevronRight className="w-4 h-4" />
                                                    </Link>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {activeTab === 'profile' && (
                                <div>
                                    <h2 className="text-2xl font-bold mb-6">Profile Settings</h2>
                                    <form className="max-w-xl space-y-6">
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium mb-1">First Name</label>
                                                <input type="text" defaultValue="Arjun" className="w-full px-4 py-2 bg-zinc-900 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:ring-2 focus:ring-saffron-500 outline-none" />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium mb-1">Last Name</label>
                                                <input type="text" defaultValue="Kumar" className="w-full px-4 py-2 bg-zinc-900 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:ring-2 focus:ring-saffron-500 outline-none" />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium mb-1">Email</label>
                                            <input type="email" defaultValue="arjun.k@example.com" className="w-full px-4 py-2 bg-zinc-900 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:ring-2 focus:ring-saffron-500 outline-none" />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium mb-1">Phone</label>
                                            <input type="tel" defaultValue="+91 98765 43210" className="w-full px-4 py-2 bg-zinc-900 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:ring-2 focus:ring-saffron-500 outline-none" />
                                        </div>
                                        <button type="button" className="px-6 py-2 bg-saffron-600 text-white font-medium rounded-xl hover:bg-saffron-700 transition-colors">
                                            Save Changes
                                        </button>
                                    </form>
                                </div>
                            )}

                        </div>
                    </main>

                </div>
            </div>
        </div>
    );
}
