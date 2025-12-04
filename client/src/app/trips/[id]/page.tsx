'use client';
import { useState, useEffect } from 'react';
import { MapPin, Calendar, CheckCircle, ArrowLeft, Share2, Heart } from 'lucide-react';
import Link from 'next/link';
import { Trip } from '@/lib/types';

export default function TripDetails({ params }: { params: { id: string } }) {
  const [trip, setTrip] = useState<Trip | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`http://localhost:5000/api/trips/${params.id}`)
      .then(res => res.json())
      .then(setTrip)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [params.id]);

  if (loading) return <div className="h-screen bg-sand-50"></div>;
  if (!trip) return <div className="h-screen flex items-center justify-center">Trip Not Found</div>;

  return (
    <div className="min-h-screen bg-sand-50 pb-20">
        {/* Immersive Header */}
        <div className="relative h-[60vh]">
            <img src={trip.image} className="w-full h-full object-cover"/>
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-transparent to-transparent opacity-90"></div>
            <div className="absolute top-0 w-full p-6 flex justify-between items-center text-white">
                <Link href="/" className="bg-black/20 hover:bg-black/40 backdrop-blur p-3 rounded-full transition"><ArrowLeft className="w-6 h-6"/></Link>
                <div className="flex gap-4">
                    <button className="bg-black/20 hover:bg-black/40 backdrop-blur p-3 rounded-full transition"><Share2 className="w-5 h-5"/></button>
                    <button className="bg-black/20 hover:bg-black/40 backdrop-blur p-3 rounded-full transition"><Heart className="w-5 h-5"/></button>
                </div>
            </div>
            
            <div className="absolute bottom-0 w-full max-w-7xl mx-auto px-6 pb-12 left-0 right-0">
                <div className="flex gap-3 mb-4">
                    {trip.tags.map(tag => (
                        <span key={tag} className="px-3 py-1 bg-emerald-500/20 backdrop-blur border border-emerald-400/30 text-emerald-100 text-xs font-bold uppercase tracking-wider rounded-md">
                            {tag}
                        </span>
                    ))}
                </div>
                <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 leading-tight">{trip.title}</h1>
                <div className="flex items-center text-stone-300 text-lg">
                    <MapPin className="w-5 h-5 mr-2 text-emerald-400"/> {trip.destination}
                    <span className="mx-4">•</span>
                    <Calendar className="w-5 h-5 mr-2 text-emerald-400"/> {trip.dates}
                </div>
            </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-10">
                <section>
                    <h3 className="text-2xl font-bold text-emerald-900 mb-4">About the Journey</h3>
                    <p className="text-lg text-stone-600 leading-relaxed whitespace-pre-line">{trip.description}</p>
                </section>
                <section>
                    <h3 className="text-2xl font-bold text-emerald-900 mb-4">Itinerary Highlights</h3>
                    <div className="space-y-6 border-l-2 border-emerald-200 pl-6 ml-2">
                        {[1,2,3].map(day => (
                            <div key={day} className="relative">
                                <div className="absolute -left-[31px] w-4 h-4 rounded-full bg-emerald-500 border-4 border-sand-50"></div>
                                <h4 className="font-bold text-stone-900">Day {day}</h4>
                                <p className="text-stone-500">Exploration and local experiences.</p>
                            </div>
                        ))}
                    </div>
                </section>
            </div>

            {/* Sidebar Card */}
            <div className="relative">
                <div className="sticky top-24 bg-white rounded-2xl p-6 shadow-xl border border-stone-100">
                    <div className="flex justify-between items-end mb-6 pb-6 border-b border-stone-100">
                        <div>
                            <p className="text-stone-500 text-sm font-medium mb-1">Estimated Cost</p>
                            <div className="text-3xl font-bold text-emerald-800">₹{trip.budget.toLocaleString()}</div>
                        </div>
                        <div className="text-stone-400 text-sm">per person</div>
                    </div>

                    <div className="flex items-center gap-4 mb-8">
                        <img src={trip.host.avatar} className="w-14 h-14 rounded-full border-2 border-white shadow-md"/>
                        <div>
                            <div className="font-bold text-stone-900 text-lg flex items-center gap-1">
                                {trip.host.name}
                                {trip.host.verified && <CheckCircle className="w-4 h-4 text-emerald-500"/>}
                            </div>
                            <div className="text-stone-500 text-sm">Trip Host • {trip.host.rating} ★</div>
                        </div>
                    </div>

                    <button className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-emerald-200 mb-3">
                        Request to Join
                    </button>
                    <button className="w-full bg-white border-2 border-stone-200 hover:border-emerald-800 text-emerald-800 font-bold py-4 rounded-xl transition-all">
                        Message Host
                    </button>
                    
                    <p className="text-center text-xs text-stone-400 mt-4">Free cancellation up to 7 days before.</p>
                </div>
            </div>
        </div>
    </div>
  );
}