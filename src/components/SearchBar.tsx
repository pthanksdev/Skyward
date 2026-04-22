import React, { useState, useEffect } from 'react';
import { View, TextInput, FlatList, TouchableOpacity, Text } from 'react-native';
import { Search, MapPin } from 'lucide-react-native';
import { weatherService, GeocodingResult } from '../services/weatherService';
import { useWeatherStore } from '../store/useWeatherStore';

export const SearchBar = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<GeocodingResult[]>([]);
  const setLocation = useWeatherStore((state) => state.setLocation);

  useEffect(() => {
    const timer = setTimeout(async () => {
      if (query.length > 2) {
        const data = await weatherService.searchLocations(query);
        setResults(data);
      } else {
        setResults([]);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  const handleSelect = (loc: GeocodingResult) => {
    setLocation(loc);
    setQuery('');
    setResults([]);
  };

  return (
    <View className="z-50 px-4 pt-2">
      <View className="flex-row items-center bg-slate-900/80 border border-slate-800 rounded-2xl px-4 py-3 shadow-lg">
        <Search size={20} color="#94a3b8" />
        <TextInput
          placeholder="Search city..."
          placeholderTextColor="#64748b"
          className="flex-1 ml-3 text-white text-lg"
          value={query}
          onChangeText={setQuery}
        />
        <MapPin size={20} color="#60a5fa" />
      </View>
      
      {results.length > 0 && (
        <View className="absolute top-20 left-4 right-4 bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl z-50">
          {results.map((loc) => (
            <TouchableOpacity
              key={loc.id}
              className="p-4 border-b border-slate-800 flex-row items-center justify-between"
              onPress={() => handleSelect(loc)}
            >
              <View>
                <Text className="text-white font-semibold text-lg">{loc.name}</Text>
                <Text className="text-slate-400 text-sm">
                  {loc.admin1 ? `${loc.admin1}, ` : ''}{loc.country}
                </Text>
              </View>
              <Text className="text-slate-500 text-xs">
                {loc.latitude.toFixed(2)}, {loc.longitude.toFixed(2)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
};
