'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CreateTrip() {
    const router = useRouter();
    const [formData, setFormData] = useState({ destination: '', title: '', budget: '', dates: '' });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const newTrip = {
            ...formData,
            budget: Number(formData.budget),
            description: "A newly created custom trip.",
            image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=800",
            tags: ["New", "Custom"],
            host: { name: "Guest User", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Guest", verified: false, rating: 5.0 }
        };

        await fetch('http://localhost:5000/api/trips', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newTrip)
        });
        router.push('/');
    };

    return (
        <div className="min-h-screen bg-sand-50 py-20 px-4">
            <div className="max-w-xl mx-auto bg-white p-8 rounded-2xl shadow-xl border border-stone-100">
                <h1 className="text-2xl font-bold text-emerald-900 mb-6">Create a New Trip</h1>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-bold text-stone-700 mb-1">Title</label>
                        <input className="w-full p-3 border rounded-lg" required onChange={e => setFormData({...formData, title: e.target.value})}/>
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-stone-700 mb-1">Destination</label>
                        <input className="w-full p-3 border rounded-lg" required onChange={e => setFormData({...formData, destination: e.target.value})}/>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-bold text-stone-700 mb-1">Dates</label>
                            <input className="w-full p-3 border rounded-lg" placeholder="e.g. Jun 10 - Jun 15" required onChange={e => setFormData({...formData, dates: e.target.value})}/>
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-stone-700 mb-1">Budget (₹)</label>
                            <input className="w-full p-3 border rounded-lg" type="number" required onChange={e => setFormData({...formData, budget: e.target.value})}/>
                        </div>
                    </div>
                    <button type="submit" className="w-full bg-emerald-800 text-white py-3 rounded-xl font-bold mt-4">Post Trip</button>
                </form>
            </div>
        </div>
    );
}