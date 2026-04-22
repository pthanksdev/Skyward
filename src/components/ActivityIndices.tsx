import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { Footprints, Mountain, Star, Eye } from 'lucide-react-native';
import { useWeatherStore } from '../store/useWeatherStore';

export const ActivityIndices = () => {
  const { weather } = useWeatherStore();
  
  if (!weather) return null;

  const current = weather.current;
  const temp = current.temperature_2m;
  const rain = current.precipitation;
  const cloudCover = weather.hourly ? weather.hourly.weather_code[new Date().getHours()] : 0; // Simple cloud check

  // Running Score (0-100)
  const calculateRunning = () => {
    let score = 100;
    if (rain > 0) score -= 40;
    if (temp > 30 || temp < 5) score -= 30;
    if (temp > 25 || temp < 10) score -= 10;
    return Math.max(0, score);
  };

  // Hiking Score (0-100)
  const calculateHiking = () => {
    let score = 100;
    if (rain > 0) score -= 50;
    if (temp > 35 || temp < 0) score -= 40;
    return Math.max(0, score);
  };

  // Stargazing (0-100)
  const calculateStar = () => {
    let score = 100;
    if (cloudCover >= 1) score -= 30;
    if (cloudCover >= 2) score -= 40;
    if (cloudCover >= 3) score -= 30;
    if (rain > 0) score -= 100;
    return Math.max(0, score);
  };

  const activities = [
    { name: 'Running', score: calculateRunning(), icon: Footprints, color: 'text-emerald-400' },
    { name: 'Hiking', score: calculateHiking(), icon: Mountain, color: 'text-orange-400' },
    { name: 'Stargazing', score: calculateStar(), icon: Star, color: 'text-purple-400' },
  ];

  const getRating = (s: number) => {
    if (s > 80) return 'Excellent';
    if (s > 60) return 'Good';
    if (s > 40) return 'Fair';
    return 'Poor';
  };

  return (
    <View className="px-4 mt-8">
      <Text className="text-white text-lg font-bold mb-4 ml-2">Activity Guide</Text>
      <View className="flex-row justify-between">
        {activities.map((act) => {
          const Icon = act.icon;
          return (
            <View key={act.name} className="flex-1 bg-slate-900/40 border border-slate-800 rounded-3xl p-4 mx-1 items-center">
              <View className="bg-slate-950 p-2 rounded-xl mb-2">
                <Icon size={20} className={act.color} />
              </View>
              <Text className="text-white font-semibold text-xs">{act.name}</Text>
              <Text className={`text-sm font-bold mt-1 ${act.score > 60 ? 'text-emerald-400' : act.score > 30 ? 'text-yellow-400' : 'text-red-400'}`}>
                {getRating(act.score)}
              </Text>
            </View>
          );
        })}
      </View>
    </View>
  );
};
