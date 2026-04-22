import axios from 'axios';

const WEATHER_BASE_URL = process.env.EXPO_PUBLIC_WEATHER_API_URL || 'https://api.open-meteo.com/v1';
const GEOCODING_BASE_URL = process.env.EXPO_PUBLIC_GEO_API_URL || 'https://geocoding-api.open-meteo.com/v1';
const AQI_BASE_URL = process.env.EXPO_PUBLIC_AQI_API_URL || 'https://air-quality-api.open-meteo.com/v1';

export interface WeatherData {
  current: {
    temperature_2m: number;
    relative_humidity_2m: number;
    apparent_temperature: number;
    is_day: number;
    precipitation: number;
    weather_code: number;
    wind_speed_10m: number;
  };
  hourly: {
    time: string[];
    temperature_2m: number[];
    weather_code: number[];
  };
  daily: {
    time: string[];
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    sunrise: string[];
    sunset: string[];
    uv_index_max: number[];
  };
}

export interface GeocodingResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country: string;
  admin1?: string; // State or province
}

export const weatherService = {
  fetchWeather: async (lat: number, lon: number): Promise<WeatherData> => {
    const response = await axios.get(`${WEATHER_BASE_URL}/forecast`, {
      params: {
        latitude: lat,
        longitude: lon,
        current: 'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m',
        hourly: 'temperature_2m,weather_code',
        daily: 'weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max',
        timezone: 'auto',
        forecast_days: 7,
      },
    });
    return response.data;
  },

  searchLocations: async (query: string): Promise<GeocodingResult[]> => {
    if (!query || query.length < 2) return [];
    const response = await axios.get(`${GEOCODING_BASE_URL}/search`, {
      params: {
        name: query,
        count: 5,
        language: 'en',
        format: 'json',
      },
    });
    return response.data.results || [];
  },

  fetchAirQuality: async (lat: number, lon: number) => {
    const response = await axios.get(`${AQI_BASE_URL}/air-quality`, {
      params: {
        latitude: lat,
        longitude: lon,
        current: 'european_aqi,us_aqi,pollen_fraction_grass,pollen_fraction_olive,pollen_fraction_birch',
      },
    });
    return response.data;
  },
};
