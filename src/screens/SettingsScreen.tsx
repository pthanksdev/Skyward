import React from 'react';
import { View, Text, Switch, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useWeatherStore } from '../store/useWeatherStore';
import { AnimatedBackground } from '../components/AnimatedBackground';

export const SettingsScreen = () => {
  const { showMap, showIndices, showLifestyle, toggleWidget, unit, toggleUnit } = useWeatherStore();

  return (
    <SafeAreaView className="flex-1 bg-slate-950" edges={['top']}>
      <AnimatedBackground />
      <View className="px-6 pt-6">
        <Text className="text-white text-3xl font-bold mb-8">Settings</Text>
      </View>
      
      <ScrollView className="flex-1 px-6">
        <View className="bg-slate-900/50 p-6 rounded-3xl border border-slate-800 mb-6">
          <Text className="text-slate-400 text-sm font-bold uppercase mb-4">Unit Settings</Text>
          <View className="flex-row items-center justify-between">
            <View>
              <Text className="text-white text-lg font-semibold">Temperature Unit</Text>
              <Text className="text-slate-400 text-sm">{unit === 'celsius' ? 'Celsius (°C)' : 'Fahrenheit (°F)'}</Text>
            </View>
            <Switch 
              value={unit === 'fahrenheit'} 
              onValueChange={toggleUnit}
              trackColor={{ false: '#1e293b', true: '#3b82f6' }}
            />
          </View>
        </View>

        <View className="bg-slate-900/50 p-6 rounded-3xl border border-slate-800">
          <Text className="text-slate-400 text-sm font-bold uppercase mb-4">Dashboard Customization</Text>
          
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

            <View className="flex-row items-center justify-between py-2 border-t border-slate-800/50 pt-4">
              <View>
                <Text className="text-white text-lg font-semibold">Activity Guide</Text>
                <Text className="text-slate-400 text-sm">Running, Hiking & Stargazing</Text>
              </View>
              <Switch 
                value={showIndices} 
                onValueChange={() => toggleWidget('indices')}
                trackColor={{ false: '#1e293b', true: '#3b82f6' }}
              />
            </View>

            <View className="flex-row items-center justify-between py-2 border-t border-slate-800/50 pt-4">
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
        </View>
        
        <View className="py-10">
          <Text className="text-slate-600 text-center text-xs">
            Skyward v1.0.0
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
