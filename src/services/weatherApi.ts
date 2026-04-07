import axios from 'axios';

const API_KEY = '5d53853d66a0f93d8bc12ce67b3fb02c'; // Clé fournie par l'utilisateur
const BASE_URL = 'https://api.openweathermap.org/data/2.5';
const GEO_URL = 'https://api.openweathermap.org/geo/1.0';

export interface WeatherData {
  city: string;
  temp: number;
  description: string;
  humidity: number;
  windSpeed: number;
  icon: string;
  condition: string;
}

export interface ForecastData {
  date: string;
  temp: number;
  description: string;
  icon: string;
}

// Mock Data for Dakar and Paris
const MOCK_DATA: Record<string, { current: WeatherData; forecast: ForecastData[] }> = {
  dakar: {
    current: {
      city: 'Dakar',
      temp: 26,
      description: 'Ciel dégagé',
      condition: 'Clear',
      humidity: 65,
      windSpeed: 5.2,
      icon: '01d',
    },
    forecast: [
      { date: 'Demain', temp: 27, description: 'Soleil', icon: '01d' },
      { date: 'Mercredi', temp: 25, description: 'Nuageux', icon: '02d' },
      { date: 'Jeudi', temp: 24, description: 'Partiellement nuageux', icon: '03d' },
      { date: 'Vendredi', temp: 26, description: 'Soleil', icon: '01d' },
      { date: 'Samedi', temp: 28, description: 'Ensoleillé', icon: '01d' },
    ],
  },
  paris: {
    current: {
      city: 'Paris',
      temp: 12,
      description: 'Pluie légère',
      condition: 'Rain',
      humidity: 80,
      windSpeed: 3.5,
      icon: '10d',
    },
    forecast: [
      { date: 'Demain', temp: 10, description: 'Pluie', icon: '09d' },
      { date: 'Mercredi', temp: 13, description: 'Nuages', icon: '04d' },
      { date: 'Jeudi', temp: 15, description: 'Soleil', icon: '01d' },
      { date: 'Vendredi', temp: 14, description: 'Nuageux', icon: '02d' },
      { date: 'Samedi', temp: 16, description: 'Ciel dégagé', icon: '01d' },
    ],
  },
};

export const getWeather = async (city: string): Promise<{ current: WeatherData; forecast: ForecastData[] }> => {
  const cityLower = city.toLowerCase();

  try {
    // 1. Get Coordinates
    const geoRes = await axios.get(`${GEO_URL}/direct?q=${city}&limit=1&appid=${API_KEY}`);
    if (geoRes.data.length === 0) throw new Error('City not found');
    const { lat, lon, name } = geoRes.data[0];

    // 2. Get Current Weather
    const weatherRes = await axios.get(`${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=fr`);
    
    // 3. Get Forecast
    const forecastRes = await axios.get(`${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=fr`);

    const current: WeatherData = {
      city: name,
      temp: Math.round(weatherRes.data.main.temp),
      description: weatherRes.data.weather[0].description,
      condition: weatherRes.data.weather[0].main,
      humidity: weatherRes.data.main.humidity,
      windSpeed: weatherRes.data.wind.speed,
      icon: weatherRes.data.weather[0].icon,
    };

    // Filter forecast for daily entries (e.g., at 12:00)
    const forecast: ForecastData[] = forecastRes.data.list
      .filter((item: any) => item.dt_txt.includes('12:00:00'))
      .map((item: any) => ({
        date: new Date(item.dt * 1000).toLocaleDateString('fr-FR', { weekday: 'long' }),
        temp: Math.round(item.main.temp),
        description: item.weather[0].description,
        icon: item.weather[0].icon,
      }));

    return { current, forecast };
  } catch (error: any) {
    if (error.response?.status === 401) {
      console.error('Erreur 401: Clé API invalide ou non activée.');
      throw new Error('Clé API non valide. Si vous venez de la créer, elle peut mettre 1 à 2 heures à s\'activer.');
    }
    console.error('Error fetching weather:', error);
    throw error;
  }
};
