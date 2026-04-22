import React from 'react';
import { View, Text, Switch, TouchableOpacity } from 'react-native';
import { Settings, X } from 'lucide-react-native';
import { useWeatherStore } from '../store/useWeatherStore';

export const DashboardSettings = ({ onClose }: { onClose: () => void }) => {
  const { showMap, showIndices, showLifestyle, toggleWidget } = useWeatherStore();

  return (
    <View className="bg-slate-900 p-8 rounded-t-3xl border-t border-slate-800 shadow-2xl">
      <View className="flex-row justify-between items-center mb-8">
        <Text className="text-white text-2xl font-bold">Customize Dashboard</Text>
        <TouchableOpacity onPress={onClose} className="p-2 bg-slate-800 rounded-full">
          <X size={20} color="#94a3b8" />
        </TouchableOpacity>
      </View>

      <View className="space-y-6">
        <View className="flex-row items-center justify-between py-2">
          <View>
            <Text className="text-white text-lg font-semibold">Weather Map</Text>
            <Text className="text-slate-400 text-sm">Show interactive radar map</Text>
          </View>
          <Switch 
            value={showMap} 
            onValueChange={() => toggleWidget('map')}
            trackColor={{ false: '#1e293b', true: '#3b82f6' }}
          />
        </View>

        <View className="flex-row items-center justify-between py-2">
          <View>
            <Text className="text-white text-lg font-semibold">Activity Guide</Text>
            <Text className="text-slate-400 text-sm">Running, Hiking & Stargazing scores</Text>
          </View>
          <Switch 
            value={showIndices} 
            onValueChange={() => toggleWidget('indices')}
            trackColor={{ false: '#1e293b', true: '#3b82f6' }}
          />
        </View>

        <View className="flex-row items-center justify-between py-2">
          <View>
            <Text className="text-white text-lg font-semibold">Lifestyle Widget</Text>
            <Text className="text-slate-400 text-sm">Clothing recommendations</Text>
          </View>
          <Switch 
            value={showLifestyle} 
            onValueChange={() => toggleWidget('lifestyle')}
            trackColor={{ false: '#1e293b', true: '#3b82f6' }}
          />
        </View>
      </View>
      
      <View className="mt-8 mb-4">
        <Text className="text-slate-500 text-center text-xs">
          Settings are saved automatically to your device.
        </Text>
      </View>
    </View>
  );
};
