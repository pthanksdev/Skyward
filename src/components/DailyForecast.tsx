import React from 'react';
import { View, Text } from 'react-native';
import { useWeatherStore } from '../store/useWeatherStore';
import { getWeatherCondition } from '../utils/weatherUtils';

export const DailyForecast = () => {
  const { weather } = useWeatherStore();
  
  if (!weather) return null;

  const daily = weather.daily;

  return (
    <View className="px-4 mt-10">
      <View className="bg-slate-900/40 border border-slate-800 rounded-3xl p-6">
        <Text className="text-white text-lg font-bold mb-4">7-Day Forecast</Text>
        {daily.time.map((date, index) => {
          const maxTemp = Math.round(daily.temperature_2m_max[index]);
          const minTemp = Math.round(daily.temperature_2m_min[index]);
          const code = daily.weather_code[index];
          const condition = getWeatherCondition(code);
          const Icon = condition.icon;
          const dayName = new Date(date).toLocaleDateString('en-US', { weekday: 'short' });
          const isToday = index === 0;

          return (
            <View 
              key={date} 
              className={`flex-row items-center justify-between py-4 ${index !== daily.time.length - 1 ? 'border-b border-slate-800/50' : ''}`}
            >
              <Text className={`text-lg w-12 ${isToday ? 'text-blue-400 font-bold' : 'text-slate-400'}`}>
                {isToday ? 'Today' : dayName}
              </Text>
              
              <View className="flex-row items-center flex-1 justify-center">
                <Icon size={20} className={condition.color} />
                <Text className="text-slate-300 text-sm ml-2 hidden sm:flex">{condition.label}</Text>
              </View>

              <View className="flex-row w-24 justify-end">
                <Text className="text-white font-bold text-lg">{maxTemp}°</Text>
                <Text className="text-slate-500 font-bold text-lg ml-3">{minTemp}°</Text>
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
};
