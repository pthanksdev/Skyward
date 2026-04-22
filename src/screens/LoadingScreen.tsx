import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, Easing } from 'react-native';
import { CloudSun } from 'lucide-react-native';
import { AnimatedBackground } from '../components/AnimatedBackground';

export const LoadingScreen = () => {
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Pulsing animation for the icon
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.2,
          duration: 1500,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1500,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Fade in animation for text
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      delay: 500,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <View className="flex-1 bg-slate-950 items-center justify-center">
      <AnimatedBackground />
      
      <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
        <CloudSun size={80} color="#60a5fa" strokeWidth={1.5} />
      </Animated.View>

      <Animated.View 
        style={{ opacity: fadeAnim }}
        className="mt-8 items-center"
      >
        <Text className="text-white text-4xl font-extrabold tracking-widest uppercase">
          Skyward
        </Text>
        <View className="h-1 w-12 bg-blue-500 rounded-full mt-2" />
        <Text className="text-slate-400 text-sm mt-4 font-medium tracking-[4px] uppercase">
          Initializing
        </Text>
      </Animated.View>

      <View className="absolute bottom-12 items-center">
        <Text className="text-slate-600 text-xs font-bold uppercase tracking-widest">
          Atmospheric Precision
        </Text>
      </View>
    </View>
  );
};
