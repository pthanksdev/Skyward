import React from 'react';
import { View } from 'react-native';
import { WebView } from 'react-native-webview';
import { useWeatherStore } from '../store/useWeatherStore';

export const WeatherMap = () => {
  const { location } = useWeatherStore();
  
  if (!location) return null;

  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
        <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
        <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
        <style>
          body, html, #map { height: 100%; margin: 0; padding: 0; background: #020617; }
          .leaflet-container { background: #020617; }
        </style>
      </head>
      <body>
        <div id="map"></div>
        <script>
          const map = L.map('map', {
            zoomControl: false,
            attributionControl: false
          }).setView([${location.latitude}, ${location.longitude}], 8);

          L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png').addTo(map);
          
          L.tileLayer('https://tilecache.rainviewer.com/v2/radar/current/256/{z}/{x}/{y}/2/1_1.png', {
            opacity: 0.6
          }).addTo(map);

          L.marker([${location.latitude}, ${location.longitude}]).addTo(map);
        </script>
      </body>
    </html>
  `;

  return (
    <View>
      <View className="h-72 border-y border-slate-800 bg-slate-900 shadow-xl">
        <WebView 
          originWhitelist={['*']}
          source={{ html }}
          style={{ backgroundColor: '#020617' }}
          scrollEnabled={false}
        />
      </View>
    </View>
  );
};
