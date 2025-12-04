const router = require('express').Router();
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const dbPath = path.join(__dirname, '../db.json');

// Helper: Read Data
const readDb = () => {
    try {
        const data = fs.readFileSync(dbPath, 'utf8');
        return JSON.parse(data);
    } catch (e) { return []; }
};

// Helper: Write Data
const writeDb = (data) => {
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
};

// GET all trips
router.get('/', (req, res) => {
    const { search } = req.query;
    let trips = readDb();
    if (search) {
        const q = search.toLowerCase();
        trips = trips.filter(t => 
            t.destination.toLowerCase().includes(q) || 
            t.title.toLowerCase().includes(q)
        );
    }
    res.json(trips);
});

// GET single trip
router.get('/:id', (req, res) => {
    const trips = readDb();
    const trip = trips.find(t => t.id === req.params.id);
    if (trip) res.json(trip);
    else res.status(404).json({error: "Not Found"});
});

// POST new trip
router.post('/', (req, res) => {
    const trips = readDb();
    const newTrip = { ...req.body, id: crypto.randomUUID() };
    trips.unshift(newTrip);
    writeDb(trips);
    res.json(newTrip);
});

module.exports = router;