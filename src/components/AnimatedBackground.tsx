import React, { useEffect } from 'react';
import { StyleSheet, View, Dimensions } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withRepeat, 
  withTiming, 
  withDelay,
  Easing 
} from 'react-native-reanimated';
import { useWeatherStore } from '../store/useWeatherStore';

const { width, height } = Dimensions.get('window');

const Cloud = ({ delay, top, opacity }: { delay: number, top: number, opacity: number }) => {
  const translateX = useSharedValue(-150);

  useEffect(() => {
    translateX.value = withDelay(
      delay,
      withRepeat(
        withTiming(width + 150, {
          duration: 20000,
          easing: Easing.linear,
        }),
        -1,
        false
      )
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  return (
    <Animated.View 
      style={[
        styles.cloud, 
        { top, opacity }, 
        animatedStyle
      ]} 
    />
  );
};

export const AnimatedBackground = () => {
  const { weather } = useWeatherStore();
  const isCloudy = weather && weather.current.weather_code >= 1;

  if (!isCloudy) return null;

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <Cloud delay={0} top={100} opacity={0.1} />
      <Cloud delay={5000} top={250} opacity={0.05} />
      <Cloud delay={12000} top={180} opacity={0.08} />
    </View>
  );
};

const styles = StyleSheet.create({
  cloud: {
    position: 'absolute',
    width: 250,
    height: 100,
    backgroundColor: '#ffffff',
    borderRadius: 60,
  },
});
