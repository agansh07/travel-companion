'use client';
import Link from 'next/link';
import { Globe, User, PlusCircle } from 'lucide-react';
import { useStore } from '@/store/useStore';

export default function Navbar() {
  const { isAuthenticated, login, user } = useStore();

  return (
    <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link href="/" className="flex items-center space-x-2">
            <Globe className="h-8 w-8 text-emerald-700" />
            <span className="text-xl font-bold text-emerald-900 tracking-tight">Wander<span className="text-emerald-600">Mate</span></span>
          </Link>
          
          <div className="flex items-center space-x-6">
            <Link href="/" className="text-sm font-medium text-stone-600 hover:text-emerald-700 transition">Explore</Link>
            <Link href="/trips/create" className="text-sm font-medium text-stone-600 hover:text-emerald-700 transition">Post Trip</Link>
            
            {isAuthenticated ? (
                <div className="flex items-center gap-3 bg-stone-100 pl-2 pr-4 py-1.5 rounded-full border border-stone-200">
                    <img src={user.avatar} className="w-8 h-8 rounded-full bg-white"/>
                    <span className="text-sm font-bold text-stone-700">{user.name}</span>
                </div>
            ) : (
                <button onClick={login} className="bg-emerald-800 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-emerald-900 transition shadow-lg shadow-emerald-200">
                    Sign In
                </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}