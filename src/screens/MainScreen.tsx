import React, { useEffect, useState } from 'react';
import { ScrollView, View, ActivityIndicator, Text, RefreshControl } from 'react-native';
import { useWeatherStore } from '../store/useWeatherStore';
import { weatherService } from '../services/weatherService';
import { CurrentWeather } from '../components/CurrentWeather';
import { ForecastScroll } from '../components/ForecastScroll';
import { DailyForecast } from '../components/DailyForecast';
import { LifestyleWidget } from '../components/LifestyleWidget';
import { ActivityIndices } from '../components/ActivityIndices';
import { WeatherMap } from '../components/WeatherMap';
import { AnimatedBackground } from '../components/AnimatedBackground';
import { SafeAreaView } from 'react-native-safe-area-context';

export const MainScreen = () => {
  const { 
    location, setWeather, setAirQuality, isLoading, setLoading, 
    setError, error, loadSettings, showMap, showIndices, showLifestyle 
  } = useWeatherStore();
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadSettings();
  }, []);

  const fetchData = async () => {
    if (!location) return;
    
    setLoading(true);
    setError(null);
    try {
      // Fetch weather and air quality independently to handle partial failures
      const weatherPromise = weatherService.fetchWeather(location.latitude, location.longitude)
        .then(data => setWeather(data))
        .catch(err => {
          console.error('Weather fetch error:', err);
          throw err; // Re-throw to trigger the main catch if weather fails
        });

      const aqiPromise = weatherService.fetchAirQuality(location.latitude, location.longitude)
        .then(data => setAirQuality(data))
        .catch(err => {
          console.error('AQI fetch error:', err);
          // Don't re-throw, just let it fail silently and show weather
        });

      await Promise.all([weatherPromise, aqiPromise]);
    } catch (err) {
      setError('Failed to fetch weather data. Please check your connection.');
      console.error(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [location]);

  const onRefresh = () => {
    setRefreshing(true);
    fetchData();
  };

  return (
    <SafeAreaView className="flex-1 bg-slate-950" edges={['top']}>
      <AnimatedBackground />
      <View className="px-6 pt-4 pb-2">
        <Text className="text-white text-3xl font-bold">{location?.name || 'Weather'}</Text>
        <Text className="text-slate-400 text-sm">{location?.country || ''}</Text>
      </View>
      
      <ScrollView 
        className="flex-1"
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#60a5fa" />
        }
      >
        {isLoading && !refreshing ? (
          <View className="py-20">
            <ActivityIndicator size="large" color="#60a5fa" />
            <Text className="text-slate-500 text-center mt-4">Loading forecast...</Text>
          </View>
        ) : error ? (
          <View className="py-20 px-10">
            <Text className="text-red-400 text-center text-lg">{error}</Text>
          </View>
        ) : (
          <View className="pb-10">
            <CurrentWeather />
            {showLifestyle && <LifestyleWidget />}
            {showIndices && <ActivityIndices />}
            <ForecastScroll />
            {showMap && <WeatherMap />}
            <DailyForecast />
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};
