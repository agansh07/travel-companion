import Link from 'next/link';
import { Calendar, MapPin, Star, ShieldCheck } from 'lucide-react';
import { Trip } from '@/lib/types';

export default function TripCard({ trip }: { trip: Trip }) {
  return (
    <Link href={`/trips/${trip.id}`} className="group bg-white rounded-2xl shadow-sm border border-stone-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div className="relative h-64 overflow-hidden">
        <img src={trip.image} alt={trip.destination} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
        <div className="absolute top-4 right-4 bg-white/95 backdrop-blur px-3 py-1.5 rounded-full text-sm font-bold text-emerald-800 shadow-sm">
          ₹{trip.budget.toLocaleString()}
        </div>
        <div className="absolute bottom-4 left-4 flex gap-2">
            {trip.tags.slice(0, 2).map(tag => (
                <span key={tag} className="text-[10px] font-bold uppercase tracking-wider bg-black/60 backdrop-blur text-white px-2 py-1 rounded-md">{tag}</span>
            ))}
        </div>
      </div>
      
      <div className="p-5">
        <div className="flex justify-between items-start mb-3">
            <div>
                <h3 className="text-lg font-bold text-stone-900 leading-tight mb-1 group-hover:text-emerald-700 transition">{trip.title}</h3>
                <div className="flex items-center text-stone-500 text-sm">
                    <MapPin className="h-3.5 w-3.5 mr-1" />
                    {trip.destination}
                </div>
            </div>
        </div>

        <div className="flex items-center space-x-2 text-xs font-medium text-stone-400 mb-6 bg-stone-50 p-2 rounded-lg w-fit">
          <Calendar className="h-3.5 w-3.5" />
          <span>{trip.dates}</span>
        </div>
        
        <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={trip.host.avatar} className="h-9 w-9 rounded-full border border-stone-200 bg-stone-50" />
            <div className="flex flex-col">
                <span className="text-xs font-bold text-stone-900 flex items-center gap-1">
                    {trip.host.name}
                    {trip.host.verified && <ShieldCheck className="w-3 h-3 text-emerald-500" />}
                </span>
                <span className="text-[10px] text-stone-500 flex items-center gap-1">
                    <Star className="w-3 h-3 text-amber-400 fill-amber-400"/> {trip.host.rating} Host
                </span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}