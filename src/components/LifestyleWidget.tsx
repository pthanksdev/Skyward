import React from 'react';
import { View, Text } from 'react-native';
import { Shirt, Umbrella, ShieldAlert } from 'lucide-react-native';
import { useWeatherStore } from '../store/useWeatherStore';

export const LifestyleWidget = () => {
  const { weather } = useWeatherStore();
  
  if (!weather) return null;

  const current = weather.current;
  const temp = current.temperature_2m;
  const rain = current.precipitation;
  const uv = weather.daily.uv_index_max[0];

  const getRecommendation = () => {
    if (rain > 0) return { 
      text: "It's raining! Grab an umbrella and a waterproof jacket.", 
      icon: Umbrella, 
      color: 'bg-blue-900/30', 
      iconColor: '#60a5fa' 
    };
    if (temp < 10) return { 
      text: "Chilly outside. A heavy coat and scarf are recommended.", 
      icon: Shirt, 
      color: 'bg-slate-900/30', 
      iconColor: '#94a3b8' 
    };
    if (temp < 20) return { 
      text: "Mild weather. A light jacket or sweater should suffice.", 
      icon: Shirt, 
      color: 'bg-emerald-900/30', 
      iconColor: '#34d399' 
    };
    if (temp > 30) return { 
      text: "Hot day! Wear light, breathable clothing and stay hydrated.", 
      icon: Shirt, 
      color: 'bg-orange-900/30', 
      iconColor: '#fb923c' 
    };
    return { 
      text: "Perfect conditions for a T-shirt and comfortable pants.", 
      icon: Shirt, 
      color: 'bg-indigo-900/30', 
      iconColor: '#818cf8' 
    };
  };

  const rec = getRecommendation();
  const Icon = rec.icon;

  return (
    <View className="px-4 mt-8">
      <View className={`flex-row items-center p-6 rounded-3xl border border-slate-800 ${rec.color}`}>
        <View className="bg-slate-950 p-3 rounded-2xl mr-4">
          <Icon size={24} color={rec.iconColor} />
        </View>
        <View className="flex-1">
          <Text className="text-white font-bold text-lg">Smart Suggestion</Text>
          <Text className="text-slate-400 text-sm mt-1 leading-5">
            {rec.text}
          </Text>
        </View>
      </View>

      {uv > 6 && (
        <View className="mt-3 flex-row items-center p-4 bg-red-950/20 border border-red-900/30 rounded-2xl">
          <ShieldAlert size={16} color="#f87171" className="mr-2" />
          <Text className="text-red-400 text-xs font-semibold">
            High UV Index today ({uv}). Use sunscreen!
          </Text>
        </View>
      )}
    </View>
  );
};
