const fs = require('fs');
const path = require('path');

const indianTrips = [
  {
    id: "101",
    destination: "Ladakh, India",
    title: "The Ultimate Biker's Circuit",
    dates: "Jun 15 - Jun 25, 2024",
    budget: 28000,
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&q=80&w=800",
    description: "Riding through the highest motorable roads in the world. Looking for pillion riders or fellow bikers for a Manali - Leh - Nubra - Pangong circuit.",
    tags: ["Adventure", "Biking", "Mountains"],
    host: { name: "Aryan Gill", verified: true, rating: 4.9, avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Aryan" }
  },
  {
    id: "102",
    destination: "Udaipur, Rajasthan",
    title: "Royal Heritage Photography Tour",
    dates: "Nov 10 - Nov 15, 2024",
    budget: 18000,
    image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&q=80&w=800",
    description: "Staying at havelis, capturing the sunrise at Lake Pichola, and exploring the blue city of Jodhpur.",
    tags: ["Culture", "History", "Luxury"],
    host: { name: "Meera R.", verified: true, rating: 4.7, avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Meera" }
  },
  {
    id: "103",
    destination: "Varkala, Kerala",
    title: "Cliffside Yoga & Surfing",
    dates: "Dec 01 - Dec 10, 2024",
    budget: 12000,
    image: "https://images.unsplash.com/photo-1589984662646-e7b2e4962f18?auto=format&fit=crop&q=80&w=800",
    description: "A chill trip to the cliffs of Varkala. Morning yoga sessions, afternoon surf lessons, and evening cafe hopping.",
    tags: ["Beach", "Wellness", "Chill"],
    host: { name: "Rohan Das", verified: false, rating: 4.2, avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rohan" }
  },
  {
    id: "104",
    destination: "Meghalaya, India",
    title: "Chasing Waterfalls & Living Roots",
    dates: "Sep 20 - Sep 28, 2024",
    budget: 22000,
    image: "https://images.unsplash.com/photo-1622308644420-a94bb89df054?auto=format&fit=crop&q=80&w=800",
    description: "Trekking to the Double Decker Root Bridge and exploring the crystal clear waters of Dawki.",
    tags: ["Nature", "Trekking", "Hidden Gem"],
    host: { name: "Ananya S.", verified: true, rating: 5.0, avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ananya" }
  }
];

fs.writeFileSync(path.join(__dirname, 'db.json'), JSON.stringify(indianTrips, null, 2));
console.log("✅ JSON Database populated with Indian Data!");