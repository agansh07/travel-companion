'use client';
import { useState, useEffect } from 'react';
import { Search, Compass } from 'lucide-react';
import TripCard from '@/components/TripCard';
import { Trip } from '@/lib/types';

export default function Home() {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchTrips = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/trips?search=${search}`);
        const data = await res.json();
        setTrips(data);
      } catch (error) {
        console.error("Server Error", error);
      } finally {
        setLoading(false);
      }
    };
    const timeout = setTimeout(fetchTrips, 300);
    return () => clearTimeout(timeout);
  }, [search]);

  return (
    <div className="min-h-screen pb-20 bg-sand-50">
      {/* Hero Section */}
      <div className="relative bg-emerald-900 h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1504609773096-104ff2c73ba4?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-40"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-900 to-transparent"></div>
        
        <div className="relative z-10 text-center max-w-3xl px-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-800/50 text-emerald-100 text-xs font-medium backdrop-blur-sm border border-emerald-700/50 mb-6">
            <Compass className="w-3 h-3"/> Discover India's Hidden Gems
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
            Travel is better <br/> <span className="text-emerald-400">together.</span>
          </h1>
          
          <div className="bg-white p-2 rounded-full shadow-2xl max-w-xl mx-auto flex items-center transform hover:scale-[1.01] transition-all">
            <div className="pl-6 text-stone-400">
              <Search className="h-5 w-5" />
            </div>
            <input 
              type="text"
              placeholder="Where do you want to go? (e.g., Ladakh, Kerala)" 
              className="w-full px-4 py-4 text-stone-900 placeholder-stone-400 focus:outline-none bg-transparent font-medium"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button className="bg-emerald-800 hover:bg-emerald-900 text-white px-8 py-4 rounded-full font-bold transition-colors">
              Search
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-emerald-900">Trending Destinations</h2>
            <div className="text-sm font-medium text-emerald-700 cursor-pointer hover:underline">View All</div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1,2,3].map(i => (
                <div key={i} className="h-96 bg-stone-200 rounded-2xl animate-pulse"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {trips.length > 0 ? (
                trips.map((trip) => <div key={trip.id} className="animate-fade-in"><TripCard trip={trip} /></div>)
            ) : (
                <div className="col-span-full text-center py-20 bg-white rounded-2xl border border-stone-200 border-dashed">
                    <p className="text-stone-500 text-lg">No trips found for "{search}".</p>
                    <p className="text-sm text-stone-400">Try searching for 'Goa' or 'Ladakh'</p>
                </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}