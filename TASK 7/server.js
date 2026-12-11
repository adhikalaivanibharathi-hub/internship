
const express = require("express");
const axios = require("axios");
const rateLimit = require("express-rate-limit");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

// Rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 20,
    message: { error: "Too many requests. Try again later." }
});

app.use("/api", limiter);

// Weather API
app.get("/api/weather", async (req, res) => {
    try {
        const city = req.query.city;

        if (!city || !city.trim()) {
            return res.status(400).json({
                error: "Please enter a city name."
            });
        }

        // Find city coordinates
        const geoResponse = await axios.get(
            "https://geocoding-api.open-meteo.com/v1/search",
            {
                params: {
                    name: city.trim(),
                    count: 1,
                    language: "en",
                    format: "json"
                },
                timeout: 10000
            }
        );

        if (!geoResponse.data.results ||
            geoResponse.data.results.length === 0) {
            return res.status(404).json({
                error: "City not found. Try another city."
            });
        }

        const place = geoResponse.data.results[0];

        // Get weather information
        const weatherResponse = await axios.get(
            "https://api.open-meteo.com/v1/forecast",
            {
                params: {
                    latitude: place.latitude,
                    longitude: place.longitude,
                    current: "temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m"
                },
                timeout: 10000
            }
        );

        const weather = weatherResponse.data.current;

        const descriptions = {
            0: "Clear sky",
            1: "Mainly clear",
            2: "Partly cloudy",
            3: "Overcast",
            45: "Fog",
            48: "Fog",
            51: "Light drizzle",
            53: "Drizzle",
            55: "Heavy drizzle",
            61: "Light rain",
            63: "Moderate rain",
            65: "Heavy rain",
            71: "Light snow",
            73: "Snow",
            75: "Heavy snow",
            80: "Rain showers",
            81: "Rain showers",
            82: "Heavy rain showers",
            95: "Thunderstorm"
        };

        res.json({
            city: place.name,
            country: place.country,
            temperature: weather.temperature_2m,
            humidity: weather.relative_humidity_2m,
            description: descriptions[weather.weather_code] || "Weather information",
            wind: weather.wind_speed_10m
        });

    } catch (error) {
        console.error("Weather error:", error.message);

        res.status(502).json({
            error: "Unable to get weather information. Check your internet connection."
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
