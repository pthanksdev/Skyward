import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { GeocodingResult, WeatherData } from '../services/weatherService';

interface WeatherStore {
  location: GeocodingResult | null;
  weather: WeatherData | null;
  airQuality: any | null;
  isLoading: boolean;
  error: string | null;
  unit: 'celsius' | 'fahrenheit';
  showMap: boolean;
  showIndices: boolean;
  showLifestyle: boolean;
  
  setLocation: (location: GeocodingResult) => void;
  setWeather: (weather: WeatherData) => void;
  setAirQuality: (aqi: any) => void;
  setLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
  loadSettings: () => Promise<void>;
  toggleUnit: () => void;
  toggleWidget: (widget: 'map' | 'indices' | 'lifestyle') => void;
}

const LOCATION_KEY = '@weather_location';
const SETTINGS_KEY = '@weather_settings';

export const useWeatherStore = create<WeatherStore>((set, get) => ({
  location: null,
  weather: null,
  airQuality: null,
  isLoading: false,
  error: null,
  unit: 'celsius',
  showMap: true,
  showIndices: true,
  showLifestyle: true,

  setLocation: (location) => {
    set({ location });
    AsyncStorage.setItem(LOCATION_KEY, JSON.stringify(location));
  },
  setWeather: (weather) => set({ weather }),
  setAirQuality: (airQuality) => set({ airQuality }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
  
  toggleUnit: () => {
    const newUnit = get().unit === 'celsius' ? 'fahrenheit' : 'celsius';
    set({ unit: newUnit });
    const settings = { unit: newUnit, showMap: get().showMap, showIndices: get().showIndices, showLifestyle: get().showLifestyle };
    AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  },

  toggleWidget: (widget) => {
    const key = widget === 'map' ? 'showMap' : widget === 'indices' ? 'showIndices' : 'showLifestyle';
    const newValue = !get()[key];
    set({ [key]: newValue });
    const settings = { unit: get().unit, showMap: get().showMap, showIndices: get().showIndices, showLifestyle: get().showLifestyle };
    AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  },

  loadSettings: async () => {
    try {
      const [savedLocation, savedSettings] = await Promise.all([
        AsyncStorage.getItem(LOCATION_KEY),
        AsyncStorage.getItem(SETTINGS_KEY)
      ]);

      if (savedLocation) set({ location: JSON.parse(savedLocation) });
      else set({ location: { id: 0, name: 'London', latitude: 51.5074, longitude: -0.1278, country: 'United Kingdom' } });

      if (savedSettings) {
        const settings = JSON.parse(savedSettings);
        set(settings);
      }
    } catch (e) {
      console.error('Failed to load settings', e);
    }
  },
}));
