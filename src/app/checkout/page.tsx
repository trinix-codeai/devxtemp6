"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ShieldCheck, User, CreditCard, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CheckoutPage() {
    const router = useRouter();
    const [isProcessing, setIsProcessing] = useState(false);
    const [success, setSuccess] = useState(false);

    const handlePayment = (e: React.FormEvent) => {
        e.preventDefault();
        setIsProcessing(true);

        // Simulate payment delay
        setTimeout(() => {
            setIsProcessing(false);
            setSuccess(true);

            // Redirect after success
            setTimeout(() => {
                router.push('/user/dashboard');
            }, 3000);
        }, 2000);
    };

    if (success) {
        return (
            <div className="min-h-screen bg-zinc-900 dark:bg-zinc-950 flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="bg-zinc-950 dark:bg-zinc-900 border border-zinc-700 dark:border-zinc-800 p-10 rounded-3xl shadow-xl max-w-md w-full text-center"
                >
                    <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                        <ShieldCheck className="w-10 h-10" />
                    </div>
                    <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-saffron-600 to-gold-600 mb-2">Booking Confirmed!</h2>
                    <p className="text-zinc-200 mb-6">Your spiritual journey is secured. Redirecting to your dashboard...</p>
                    <div className="animate-pulse flex space-x-2 justify-center">
                        <div className="w-2 h-2 bg-zinc-9000 rounded-full"></div>
                        <div className="w-2 h-2 bg-zinc-9000 rounded-full animation-delay-200"></div>
                        <div className="w-2 h-2 bg-zinc-9000 rounded-full animation-delay-400"></div>
                    </div>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="bg-zinc-900 dark:bg-zinc-950 min-h-screen py-12">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row gap-8">

                {/* Left Form Column */}
                <div className="flex-1 space-y-8">

                    <div className="bg-zinc-950 dark:bg-zinc-900 rounded-3xl p-6 md:p-8 border border-zinc-800 dark:border-zinc-800 shadow-sm">
                        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                            <User className="text-saffron-500" /> Passenger Details
                        </h2>
                        <form className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">First Name</label>
                                    <input type="text" required className="w-full px-4 py-2.5 bg-zinc-900 dark:bg-zinc-950 border border-zinc-700 dark:border-zinc-800 rounded-xl focus:ring-2 focus:ring-saffron-500 focus:border-transparent outline-none transition-all" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Last Name</label>
                                    <input type="text" required className="w-full px-4 py-2.5 bg-zinc-900 dark:bg-zinc-950 border border-zinc-700 dark:border-zinc-800 rounded-xl focus:ring-2 focus:ring-saffron-500 focus:border-transparent outline-none transition-all" />
                                </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Email ID</label>
                                    <input type="email" required className="w-full px-4 py-2.5 bg-zinc-900 dark:bg-zinc-950 border border-zinc-700 dark:border-zinc-800 rounded-xl focus:ring-2 focus:ring-saffron-500 focus:border-transparent outline-none transition-all" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Mobile Number</label>
                                    <input type="tel" required className="w-full px-4 py-2.5 bg-zinc-900 dark:bg-zinc-950 border border-zinc-700 dark:border-zinc-800 rounded-xl focus:ring-2 focus:ring-saffron-500 focus:border-transparent outline-none transition-all" />
                                </div>
                            </div>
                        </form>
                    </div>

                    <div className="bg-zinc-950 dark:bg-zinc-900 rounded-3xl p-6 md:p-8 border border-zinc-800 dark:border-zinc-800 shadow-sm">
                        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                            <CreditCard className="text-saffron-500" /> Payment Method
                        </h2>
                        <div className="space-y-4">
                            <label className="flex items-center gap-4 p-4 border border-saffron-500 bg-zinc-900/50 dark:bg-zinc-950 rounded-2xl cursor-pointer">
                                <input type="radio" name="payment" defaultChecked className="text-saffron-600 focus:ring-saffron-500" />
                                <span className="font-medium">UPI (GPay, PhonePe, Paytm)</span>
                            </label>
                            <label className="flex items-center gap-4 p-4 border border-zinc-200 dark:border-zinc-800 rounded-2xl cursor-pointer hover:border-saffron-300 transition-colors">
                                <input type="radio" name="payment" className="text-saffron-600 focus:ring-saffron-500" />
                                <span className="font-medium">Credit / Debit Card</span>
                            </label>
                            <label className="flex items-center gap-4 p-4 border border-zinc-200 dark:border-zinc-800 rounded-2xl cursor-pointer hover:border-saffron-300 transition-colors">
                                <input type="radio" name="payment" className="text-saffron-600 focus:ring-saffron-500" />
                                <span className="font-medium">Net Banking</span>
                            </label>
                        </div>
                    </div>

                </div>

                {/* Right Summary Column */}
                <div className="w-full lg:w-96 flex-shrink-0">
                    <div className="bg-zinc-950 dark:bg-zinc-900 rounded-3xl p-8 border border-zinc-700 dark:border-zinc-800 shadow-xl shadow-saffron-500/5 sticky top-28">
                        <h3 className="font-bold text-lg mb-4 pb-4 border-b border-zinc-100 dark:border-zinc-800">Booking Summary</h3>

                        <div className="space-y-4 mb-6 text-sm">
                            <div className="flex justify-between">
                                <span className="text-zinc-200">Base Fare</span>
                                <span className="font-medium">₹2,499</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-zinc-200">GST (5%)</span>
                                <span className="font-medium">₹125</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-zinc-200">Platform Fee</span>
                                <span className="font-medium">₹50</span>
                            </div>
                        </div>

                        <div className="pt-4 border-t border-dashed border-zinc-200 dark:border-zinc-800 mb-8">
                            <div className="flex justify-between items-center">
                                <span className="font-bold text-lg">Total Pay</span>
                                <span className="text-3xl font-black text-saffron-600 dark:text-saffron-400">₹2,674</span>
                            </div>
                            <p className="text-xs text-zinc-200 text-right mt-1">Inclusive of all taxes</p>
                        </div>

                        <button
                            onClick={handlePayment}
                            disabled={isProcessing}
                            className={`w-full py-4 text-white font-bold text-lg rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 ${isProcessing
                                    ? 'bg-zinc-400 cursor-not-allowed'
                                    : 'bg-gradient-to-r from-saffron-600 to-gold-500 hover:from-saffron-500 hover:to-gold-400 hover:-translate-y-1 shadow-saffron-500/30'
                                }`}
                        >
                            {isProcessing ? 'Processing...' : 'Pay Securely'}
                        </button>
                        <p className="text-xs text-center text-zinc-200 mt-4 flex items-center justify-center gap-1">
                            <ShieldCheck className="w-4 h-4 text-green-500" /> 100% Safe and Secure Payments
                        </p>
                    </div>
                </div>

            </div>
        </div>
    );
}
