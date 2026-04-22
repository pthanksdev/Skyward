import React from 'react';
import { View, ScrollView, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SearchBar } from '../components/SearchBar';
import { WeatherMap } from '../components/WeatherMap';
import { AnimatedBackground } from '../components/AnimatedBackground';
import { MapPin } from 'lucide-react-native';

const POPULAR_CITIES = [
  { name: 'London', country: 'United Kingdom', temp: '15°C' },
  { name: 'New York', country: 'United States', temp: '22°C' },
  { name: 'Tokyo', country: 'Japan', temp: '19°C' },
];

export const ExploreScreen = () => {
  return (
    <SafeAreaView className="flex-1 bg-slate-950" edges={['top']}>
      <AnimatedBackground />
      
      {/* Header */}
      <View className="px-6 pt-6 pb-4">
        <Text className="text-white text-4xl font-bold">Explore</Text>
        <Text className="text-slate-400 text-sm mt-1">Discover weather across the globe</Text>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Search Section */}
        <View className="px-6 mt-4">
          <View className="bg-slate-900/50 p-1 rounded-3xl border border-slate-800">
            <SearchBar />
          </View>
        </View>

        {/* Radar Section */}
        <View className="mt-10">
          <View className="px-6 flex-row items-center justify-between mb-4">
            <View>
              <Text className="text-white text-xl font-bold">Interactive Radar</Text>
              <Text className="text-slate-500 text-xs">Real-time precipitation layers</Text>
            </View>
          </View>
          <WeatherMap />
        </View>

        {/* Popular Cities Section */}
        <View className="mt-10 mb-10">
          <View className="px-6 mb-4">
            <Text className="text-white text-xl font-bold">Popular Cities</Text>
          </View>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false} 
            className="pl-6"
            contentContainerStyle={{ paddingRight: 40 }}
          >
            {POPULAR_CITIES.map((city, index) => (
              <TouchableOpacity 
                key={index}
                className="mr-4 bg-slate-900/80 p-5 rounded-[32px] border border-slate-800 w-44"
              >
                <View className="flex-row justify-between items-start mb-4">
                  <View className="bg-blue-500/10 p-2 rounded-full">
                    <MapPin size={20} color="#3b82f6" />
                  </View>
                  <Text className="text-white text-2xl font-bold">{city.temp}</Text>
                </View>
                <Text className="text-white text-lg font-bold" numberOfLines={1}>
                  {city.name}
                </Text>
                <Text className="text-slate-500 text-xs uppercase tracking-widest font-bold">
                  {city.country}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
