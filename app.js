require('dotenv').config();
const express = require('express');
const path = require('path');
const { getWeather } = require('./weatherService');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// API Routes
app.get('/api/weather/:city', async (req, res) => {
    const city = req.params.city.trim();

    if (!city) {
        return res.status(400).json({ 
            success: false, 
            error: 'City name is required.' 
        });
    }

    try {
        const weather = await getWeather(city);
        res.json({ 
            success: true, 
            data: weather 
        });
    } catch (error) {
        res.status(400).json({ 
            success: false, 
            error: error.message 
        });
    }
});

// Serve frontend
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`🌤️ Weather App Server running at http://localhost:${PORT}`);
});