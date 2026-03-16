import Link from 'next/link';
import { Menu, User, Bell, Map } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full backdrop-blur-md bg-zinc-950/90 dark:bg-black/80 border-b border-zinc-700 dark:border-saffron-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-saffron-500 to-gold-500 flex items-center justify-center text-white shadow-lg shadow-saffron-500/30 group-hover:scale-105 transition-transform duration-300">
              <Map className="w-6 h-6" />
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-saffron-600 to-gold-600 dark:from-saffron-400 dark:to-gold-400 tracking-tight">
                TirthYatra
              </span>
              <span className="text-xs text-white dark:text-saffron-200 font-medium tracking-wide uppercase">
                Spiritual Journeys
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/search" className="text-sm font-medium text-white hover:text-saffron-600 dark:hover:text-saffron-400 transition-colors">
              Book Bus
            </Link>
            <Link href="/packages" className="text-sm font-medium text-white hover:text-saffron-600 dark:hover:text-saffron-400 transition-colors">
              Yatra Packages
            </Link>
            <Link href="/darshan" className="text-sm font-medium text-white hover:text-saffron-600 dark:hover:text-saffron-400 transition-colors">
              VIP Darshan
            </Link>
          </div>

          {/* User Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="p-2 rounded-full hover:bg-zinc-900 dark:hover:bg-saffron-950/50 text-white transition-colors relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-zinc-9000 border-2 border-white dark:border-black"></span>
            </button>
            <Link href="/user/dashboard" className="flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900 dark:bg-saffron-950/30 text-white dark:text-saffron-200 hover:bg-zinc-800 dark:hover:bg-saffron-900/50 transition-colors font-medium text-sm">
              <User className="w-4 h-4" />
              <span>SignIn / Register</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button className="p-2 rounded-md hover:bg-zinc-900 dark:hover:bg-saffron-950/50 text-white transition-colors">
              <Menu className="w-6 h-6" />
            </button>
          </div>
          
        </div>
      </div>
    </nav>
  );
}
