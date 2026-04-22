import React from 'react';
import { ScrollView, View, Text } from 'react-native';
import { useWeatherStore } from '../store/useWeatherStore';
import { getWeatherCondition } from '../utils/weatherUtils';
import { formatTemp } from '../utils/tempUtils';

export const ForecastScroll = () => {
  const { weather, unit } = useWeatherStore();
  
  if (!weather) return null;

  const hourly = weather.hourly;
  const currentHour = new Date().getHours();
  const next24Hours = hourly.time.slice(currentHour, currentHour + 24);

  return (
    <View className="px-4 mt-8">
      <Text className="text-white text-lg font-bold mb-4 ml-2">Hourly Forecast</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row">
        {next24Hours.map((time, index) => {
          const actualIndex = currentHour + index;
          const temp = formatTemp(hourly.temperature_2m[actualIndex], unit);
          const code = hourly.weather_code[actualIndex];
          const condition = getWeatherCondition(code);
          const Icon = condition.icon;
          const label = index === 0 ? 'Now' : new Date(time).getHours() + ':00';

          return (
            <View 
              key={time} 
              className="items-center bg-slate-900/40 border border-slate-800 rounded-3xl p-4 mr-3 min-w-[80px]"
            >
              <Text className="text-slate-400 text-xs mb-3">{label}</Text>
              <Icon size={24} className={condition.color} />
              <Text className="text-white font-bold text-lg mt-3">{temp}°</Text>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
};
