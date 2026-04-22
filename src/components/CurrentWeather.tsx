import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Thermometer, Wind, Droplets } from 'lucide-react-native';
import { useWeatherStore } from '../store/useWeatherStore';
import { getWeatherCondition } from '../utils/weatherUtils';
import { formatTemp } from '../utils/tempUtils';

export const CurrentWeather = () => {
  const { weather, location, unit, toggleUnit } = useWeatherStore();
  
  if (!weather) return null;

  const current = weather.current;
  const condition = getWeatherCondition(current.weather_code);
  const Icon = condition.icon;

  return (
    <View className="items-center py-8">
      <Text className="text-white text-2xl font-light tracking-widest uppercase mb-1">
        {location?.name || 'Local Weather'}
      </Text>
      <Text className="text-slate-400 text-base mb-6">
        {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
      </Text>

      <View className="bg-blue-500/10 p-6 rounded-full mb-6">
        <Icon size={100} className={condition.color} />
      </View>

      <TouchableOpacity onPress={toggleUnit} className="items-center mb-8">
        <Text className="text-white text-8xl font-bold">
          {formatTemp(current.temperature_2m, unit)}°
        </Text>
        <Text className="text-blue-400 text-2xl font-medium">
          {condition.label} {unit === 'celsius' ? 'C' : 'F'}
        </Text>
      </TouchableOpacity>

      <View className="flex-row justify-between w-full px-8">
        <View className="items-center bg-slate-900/50 p-4 rounded-3xl border border-slate-800 flex-1 mx-2">
          <Droplets size={24} color="#60a5fa" />
          <Text className="text-slate-400 text-sm mt-2">Humidity</Text>
          <Text className="text-white font-bold">{current.relative_humidity_2m}%</Text>
        </View>
        <View className="items-center bg-slate-900/50 p-4 rounded-3xl border border-slate-800 flex-1 mx-2">
          <Wind size={24} color="#34d399" />
          <Text className="text-slate-400 text-sm mt-2">Wind</Text>
          <Text className="text-white font-bold">{current.wind_speed_10m} km/h</Text>
        </View>
        <View className="items-center bg-slate-900/50 p-4 rounded-3xl border border-slate-800 flex-1 mx-2">
          <Thermometer size={24} color="#f87171" />
          <Text className="text-slate-400 text-sm mt-2">Feels like</Text>
          <Text className="text-white font-bold">{formatTemp(current.apparent_temperature, unit)}°</Text>
        </View>
      </View>
    </View>
  );
};
