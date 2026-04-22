import { Sun, Cloud, CloudRain, CloudSnow, CloudLightning, Wind, Droplets, Thermometer, CloudFog, CloudDrizzle } from 'lucide-react-native';

export const getWeatherCondition = (code: number) => {
  if (code === 0) return { label: 'Clear Sky', icon: Sun, color: 'text-yellow-400' };
  if (code >= 1 && code <= 3) return { label: 'Partly Cloudy', icon: Cloud, color: 'text-gray-400' };
  if (code >= 45 && code <= 48) return { label: 'Foggy', icon: CloudFog, color: 'text-slate-400' };
  if (code >= 51 && code <= 55) return { label: 'Drizzle', icon: CloudDrizzle, color: 'text-blue-300' };
  if (code >= 61 && code <= 65) return { label: 'Rainy', icon: CloudRain, color: 'text-blue-500' };
  if (code >= 71 && code <= 77) return { label: 'Snowy', icon: CloudSnow, color: 'text-blue-100' };
  if (code >= 80 && code <= 82) return { label: 'Rain Showers', icon: CloudRain, color: 'text-blue-400' };
  if (code >= 95 && code <= 99) return { label: 'Thunderstorm', icon: CloudLightning, color: 'text-purple-500' };
  
  return { label: 'Unknown', icon: Cloud, color: 'text-gray-400' };
};

export const getAQIDetails = (aqi: number) => {
  if (aqi <= 50) return { label: 'Good', color: 'bg-green-500', text: 'text-green-500' };
  if (aqi <= 100) return { label: 'Fair', color: 'bg-yellow-500', text: 'text-yellow-500' };
  if (aqi <= 150) return { label: 'Moderate', color: 'bg-orange-500', text: 'text-orange-500' };
  return { label: 'Poor', color: 'bg-red-500', text: 'text-red-500' };
};
