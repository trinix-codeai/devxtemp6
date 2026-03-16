import Link from 'next/link';
import { Facebook, Twitter, Instagram, Youtube, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-zinc-900 dark:bg-saffron-950/20 pt-16 pb-8 border-t border-zinc-700 dark:border-saffron-900/50 mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

                    {/* Brand & About */}
                    <div className="space-y-4">
                        <h3 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-saffron-600 to-gold-600 dark:from-saffron-400 dark:to-gold-400">
                            TirthYatra
                        </h3>
                        <p className="text-sm text-zinc-500 leading-relaxed">
                            Your trusted companion for spiritual journeys across India. We provide premium bus bookings, curated Yatra packages, and seamless VIP Darshan experiences.
                        </p>
                        <div className="flex space-x-4 pt-2">
                            <a href="#" className="w-8 h-8 rounded-full bg-zinc-800 dark:bg-saffron-900/50 flex items-center justify-center text-white dark:text-saffron-300 hover:bg-saffron-200 dark:hover:bg-saffron-800 transition-colors">
                                <Facebook className="w-4 h-4" />
                            </a>
                            <a href="#" className="w-8 h-8 rounded-full bg-zinc-800 dark:bg-saffron-900/50 flex items-center justify-center text-white dark:text-saffron-300 hover:bg-saffron-200 dark:hover:bg-saffron-800 transition-colors">
                                <Twitter className="w-4 h-4" />
                            </a>
                            <a href="#" className="w-8 h-8 rounded-full bg-zinc-800 dark:bg-saffron-900/50 flex items-center justify-center text-white dark:text-saffron-300 hover:bg-saffron-200 dark:hover:bg-saffron-800 transition-colors">
                                <Instagram className="w-4 h-4" />
                            </a>
                            <a href="#" className="w-8 h-8 rounded-full bg-zinc-800 dark:bg-saffron-900/50 flex items-center justify-center text-white dark:text-saffron-300 hover:bg-saffron-200 dark:hover:bg-saffron-800 transition-colors">
                                <Youtube className="w-4 h-4" />
                            </a>
                        </div>
                    </div>

                    {/* Popular Routes */}
                    <div className="space-y-4">
                        <h4 className="text-sm font-semibold text-white uppercase tracking-wider relative inline-block">
                            Popular Routes
                            <span className="absolute -bottom-1 left-0 w-1/2 h-0.5 bg-zinc-9000 rounded-full"></span>
                        </h4>
                        <ul className="space-y-2 mt-4">
                            <li><Link href="/search?route=delhi-haridwar" className="text-sm text-zinc-200 hover:text-saffron-600 dark:hover:text-saffron-400 transition-colors">Delhi to Haridwar Bus</Link></li>
                            <li><Link href="/search?route=bangalore-tirupati" className="text-sm text-zinc-200 hover:text-saffron-600 dark:hover:text-saffron-400 transition-colors">Bangalore to Tirupati Bus</Link></li>
                            <li><Link href="/search?route=mumbai-shirdi" className="text-sm text-zinc-200 hover:text-saffron-600 dark:hover:text-saffron-400 transition-colors">Mumbai to Shirdi Bus</Link></li>
                            <li><Link href="/search?route=varanasi-ayodhya" className="text-sm text-zinc-200 hover:text-saffron-600 dark:hover:text-saffron-400 transition-colors">Varanasi to Ayodhya Bus</Link></li>
                            <li><Link href="/search?route=chennai-madurai" className="text-sm text-zinc-200 hover:text-saffron-600 dark:hover:text-saffron-400 transition-colors">Chennai to Madurai Bus</Link></li>
                        </ul>
                    </div>

                    {/* Featured Packages */}
                    <div className="space-y-4">
                        <h4 className="text-sm font-semibold text-white uppercase tracking-wider relative inline-block">
                            Featured Yatras
                            <span className="absolute -bottom-1 left-0 w-1/2 h-0.5 bg-zinc-9000 rounded-full"></span>
                        </h4>
                        <ul className="space-y-2 mt-4">
                            <li><Link href="/packages/chardham" className="text-sm text-zinc-200 hover:text-saffron-600 dark:hover:text-saffron-400 transition-colors">Char Dham Yatra</Link></li>
                            <li><Link href="/packages/kedarnath" className="text-sm text-zinc-200 hover:text-saffron-600 dark:hover:text-saffron-400 transition-colors">Kedarnath Darshan</Link></li>
                            <li><Link href="/packages/vaishnodevi" className="text-sm text-zinc-200 hover:text-saffron-600 dark:hover:text-saffron-400 transition-colors">Mata Vaishno Devi</Link></li>
                            <li><Link href="/packages/kashi" className="text-sm text-zinc-200 hover:text-saffron-600 dark:hover:text-saffron-400 transition-colors">Kashi Vishwanath Tour</Link></li>
                            <li><Link href="/packages/jagannath" className="text-sm text-zinc-200 hover:text-saffron-600 dark:hover:text-saffron-400 transition-colors">Jagannath Puri Rath Yatra</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-4">
                        <h4 className="text-sm font-semibold text-white uppercase tracking-wider relative inline-block">
                            Contact Us
                            <span className="absolute -bottom-1 left-0 w-1/2 h-0.5 bg-zinc-9000 rounded-full"></span>
                        </h4>
                        <ul className="space-y-4 mt-4">
                            <li className="flex items-start space-x-3 text-sm text-zinc-200">
                                <MapPin className="w-5 h-5 text-saffron-500 shrink-0" />
                                <span>108 Spiritual Avenue, Rishikesh, Uttarakhand 249201, India</span>
                            </li>
                            <li className="flex items-center space-x-3 text-sm text-zinc-200">
                                <Phone className="w-4 h-4 text-saffron-500 shrink-0" />
                                <span>+91 1800 123 4567 (Toll Free)</span>
                            </li>
                            <li className="flex items-center space-x-3 text-sm text-zinc-200">
                                <Mail className="w-4 h-4 text-saffron-500 shrink-0" />
                                <a href="mailto:namaste@tirthyatra.com" className="hover:text-saffron-600 dark:hover:text-saffron-400 transition-colors">namaste@tirthyatra.com</a>
                            </li>
                        </ul>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-zinc-700 dark:border-saffron-900/50 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                    <p className="text-sm text-zinc-200">
                        &copy; {new Date().getFullYear()} TirthYatra Platform. All rights reserved.
                    </p>
                    <div className="flex space-x-6 text-sm text-zinc-200">
                        <Link href="/privacy" className="hover:text-saffron-600 dark:hover:text-saffron-400 transition-colors">Privacy Policy</Link>
                        <Link href="/terms" className="hover:text-saffron-600 dark:hover:text-saffron-400 transition-colors">Terms of Service</Link>
                        <Link href="/cancellation" className="hover:text-saffron-600 dark:hover:text-saffron-400 transition-colors">Cancellation Policy</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
