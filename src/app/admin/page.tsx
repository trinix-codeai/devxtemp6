"use client";

import { useState } from 'react';
import {
    BarChart, Users, Bus, TicketCheck, TrendingUp, IndianRupee,
    Calendar, Map, Settings, LogOut, Search, ChevronRight, Activity
} from 'lucide-react';
import Link from 'next/link';

export default function AdminDashboard() {
    const [activeTab, setActiveTab] = useState<'overview' | 'bookings'>('overview');

    const stats = [
        { title: 'Total Revenue', value: '₹12.4L', icon: <IndianRupee className="w-6 h-6 text-emerald-500" />, trend: '+14%', color: 'border-emerald-500/50 hover:bg-emerald-500/5' },
        { title: 'Total Bookings', value: '842', icon: <TicketCheck className="w-6 h-6 text-saffron-500" />, trend: '+8%', color: 'border-saffron-500/50 hover:bg-zinc-9000/5' },
        { title: 'Active Yatras', value: '14', icon: <Map className="w-6 h-6 text-purple-500" />, trend: 'Stable', color: 'border-purple-500/50 hover:bg-purple-500/5' },
        { title: 'Bus Operators', value: '28', icon: <Bus className="w-6 h-6 text-blue-500" />, trend: '+2', color: 'border-blue-500/50 hover:bg-blue-500/5' },
    ];

    const recentBookings = [
        { id: 'BKG-872391', user: 'Arjun Kumar', type: 'Package: Char Dham', date: 'Just now', amount: 24999, status: 'Confirmed' },
        { id: 'BKG-872390', user: 'Meera Rajput', type: 'Bus: Delhi-Haridwar', date: '10 mins ago', amount: 850, status: 'Confirmed' },
        { id: 'BKG-872389', user: 'Rakesh S', type: 'Darshan: Tirupati', date: '1 hour ago', amount: 4500, status: 'Pending' },
        { id: 'BKG-872388', user: 'Priya Verma', type: 'Package: Kashi Tour', date: '3 hours ago', amount: 12500, status: 'Confirmed' },
    ];

    return (
        <div className="bg-zinc-900 dark:bg-zinc-950 min-h-screen flex flex-col md:flex-row">

            {/* Admin Sidebar */}
            <aside className="w-full md:w-64 bg-zinc-950 dark:bg-zinc-900 border-r border-zinc-200 dark:border-zinc-800 flex-shrink-0 flex flex-col hidden md:flex min-h-screen sticky top-0">
                <div className="p-6 border-b border-zinc-200 dark:border-zinc-800">
                    <h2 className="text-xl font-black bg-clip-text text-transparent bg-gradient-to-r from-saffron-600 to-gold-600">
                        TirthYatra Admin
                    </h2>
                    <p className="text-xs text-zinc-200 mt-1">Platform Management</p>
                </div>

                <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                    <button
                        onClick={() => setActiveTab('overview')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'overview' ? 'bg-zinc-900 dark:bg-saffron-950/30 text-saffron-600 dark:text-saffron-400 font-semibold shadow-sm' : 'hover:bg-zinc-800 dark:hover:bg-zinc-800 text-zinc-200'}`}
                    >
                        <BarChart className="w-5 h-5" /> Dashboard
                    </button>
                    <button
                        onClick={() => setActiveTab('bookings')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'bookings' ? 'bg-zinc-900 dark:bg-saffron-950/30 text-saffron-600 dark:text-saffron-400 font-semibold shadow-sm' : 'hover:bg-zinc-800 dark:hover:bg-zinc-800 text-zinc-200'}`}
                    >
                        <TicketCheck className="w-5 h-5" /> All Bookings
                    </button>
                    <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-zinc-800 dark:hover:bg-zinc-800 text-zinc-200 transition-colors">
                        <Users className="w-5 h-5" /> Customers
                    </button>
                    <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-zinc-800 dark:hover:bg-zinc-800 text-zinc-200 transition-colors">
                        <Bus className="w-5 h-5" /> Operators
                    </button>
                    <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-zinc-800 dark:hover:bg-zinc-800 text-zinc-200 transition-colors">
                        <Map className="w-5 h-5" /> Packages
                    </button>
                </nav>

                <div className="p-4 border-t border-zinc-200 dark:border-zinc-800">
                    <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-zinc-800 dark:hover:bg-zinc-800 text-zinc-200 transition-colors mb-2">
                        <Settings className="w-5 h-5" /> Settings
                    </button>
                    <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-red-50 dark:hover:bg-red-950/30 text-red-500 transition-colors bg-zinc-950 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 font-medium">
                        <LogOut className="w-5 h-5" /> Sign Out
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-4 md:p-8 overflow-y-auto">

                {/* Top Header */}
                <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-white">
                            {activeTab === 'overview' ? 'Platform Overview' : 'Bookings Management'}
                        </h1>
                        <p className="text-sm text-zinc-200">Welcome back, Super Admin.</p>
                    </div>
                    <div className="relative w-full sm:w-auto">
                        <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-200" />
                        <input
                            type="text"
                            placeholder="Search booking ID..."
                            className="w-full sm:w-64 pl-10 pr-4 py-2.5 bg-zinc-950 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:ring-2 focus:ring-saffron-500 outline-none transition-all shadow-sm"
                        />
                    </div>
                </header>

                {activeTab === 'overview' && (
                    <div className="space-y-8">
                        {/* KPI Cards */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            {stats.map((stat, i) => (
                                <div key={i} className={`bg-zinc-950 dark:bg-zinc-900 p-6 rounded-2xl border ${stat.color} transition-all shadow-sm`}>
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="p-3 bg-zinc-900 dark:bg-zinc-800 rounded-xl">
                                            {stat.icon}
                                        </div>
                                        <span className={`text-xs font-bold px-2 py-1 rounded-md ${stat.trend.includes('+') ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' : 'bg-zinc-800 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400'}`}>
                                            {stat.trend}
                                        </span>
                                    </div>
                                    <div>
                                        <h3 className="text-zinc-200 font-medium text-sm mb-1">{stat.title}</h3>
                                        <p className="text-3xl font-black text-white">{stat.value}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            {/* Chart Placeholder */}
                            <div className="lg:col-span-2 bg-zinc-950 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 shadow-sm min-h-[400px] flex flex-col">
                                <div className="flex justify-between items-center mb-6">
                                    <h3 className="font-bold text-lg flex items-center gap-2"><Activity className="w-5 h-5 text-saffron-500" /> Revenue Analytics</h3>
                                    <select className="bg-zinc-900 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg px-3 py-1.5 text-sm font-medium outline-none">
                                        <option>This Month</option>
                                        <option>Last Month</option>
                                        <option>This Year</option>
                                    </select>
                                </div>
                                <div className="flex-1 border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-xl flex items-center justify-center bg-zinc-900/50 dark:bg-zinc-950/50">
                                    <div className="text-center text-zinc-200">
                                        <BarChart className="w-12 h-12 mx-auto mb-2 opacity-20" />
                                        <p>Chart Component Placeholder</p>
                                        <p className="text-xs mt-1">(Recharts / Chart.js will go here)</p>
                                    </div>
                                </div>
                            </div>

                            {/* Recent Activity */}
                            <div className="bg-zinc-950 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 shadow-sm">
                                <div className="flex justify-between items-center mb-6">
                                    <h3 className="font-bold text-lg text-white">Recent Bookings</h3>
                                    <Link href="#" onClick={() => setActiveTab('bookings')} className="text-sm font-medium text-saffron-600 dark:text-saffron-400 hover:underline">View All</Link>
                                </div>
                                <div className="space-y-5">
                                    {recentBookings.map((bk, i) => (
                                        <div key={i} className="flex gap-4 items-center">
                                            <div className="w-10 h-10 rounded-full bg-zinc-900 dark:bg-saffron-900/30 flex items-center justify-center text-saffron-600 font-bold shrink-0">
                                                {bk.user.charAt(0)}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm font-bold text-white truncate">{bk.user}</p>
                                                <p className="text-xs text-zinc-200 truncate">{bk.type}</p>
                                            </div>
                                            <div className="text-right shrink-0">
                                                <p className="text-sm font-bold">₹{bk.amount.toLocaleString()}</p>
                                                <p className="text-[10px] text-zinc-200 uppercase">{bk.date}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'bookings' && (
                    <div className="bg-zinc-950 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl shadow-sm overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-zinc-900 dark:bg-zinc-950/50 border-b border-zinc-200 dark:border-zinc-800 text-sm tracking-wide text-zinc-200 uppercase font-semibold">
                                        <th className="p-4 px-6">Booking ID</th>
                                        <th className="p-4 px-6">Customer</th>
                                        <th className="p-4 px-6">Service</th>
                                        <th className="p-4 px-6">Amount</th>
                                        <th className="p-4 px-6">Status</th>
                                        <th className="p-4 px-6 text-right">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                                    {recentBookings.map((bk, i) => (
                                        <tr key={i} className="hover:bg-zinc-900 dark:hover:bg-zinc-800/50 transition-colors">
                                            <td className="p-4 px-6 font-medium text-sm">{bk.id}</td>
                                            <td className="p-4 px-6 text-sm font-semibold">{bk.user}</td>
                                            <td className="p-4 px-6 text-sm text-zinc-200">{bk.type}</td>
                                            <td className="p-4 px-6 text-sm font-bold">₹{bk.amount.toLocaleString()}</td>
                                            <td className="p-4 px-6">
                                                <span className={`text-[10px] px-2.5 py-1 rounded-full font-bold uppercase ${bk.status === 'Confirmed'
                                                        ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                                                        : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                                                    }`}>
                                                    {bk.status}
                                                </span>
                                            </td>
                                            <td className="p-4 px-6 text-right">
                                                <button className="text-saffron-600 hover:text-white font-medium text-sm">View</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

            </main>
        </div>
    );
}
