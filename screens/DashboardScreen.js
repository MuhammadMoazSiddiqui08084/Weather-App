import React, { useState, useEffect } from 'react';
import { 
  SafeAreaView, 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  ActivityIndicator, 
  Keyboard, 
  ScrollView
} from 'react-native';
import * as Location from 'expo-location';
import { styles, colors } from '../styles';

//Open-Meteo pull current parameters directly.
const BASE_URL = 'https://api.open-meteo.com/v1/forecast';
const GEO_URL = 'https://geocoding-api.open-meteo.com/v1/search';

export default function DashboardScreen({ navigation }) {
  const [cityInput, setCityInput] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);

  useEffect(() => {
    initializeDeviceLocation();
  }, []);

  const initializeDeviceLocation = async () => {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        fetchWeatherByCoords(40.7128, -74.0060, 'New York'); // Fallback default city
        return;
      }
      let location = await Location.getCurrentPositionAsync({});
      fetchWeatherByCoords(location.coords.latitude, location.coords.longitude, 'Local Position');
    } catch (error) {
      setErrorMessage('Failed to resolve hardware location parameters.');
      setIsLoading(false);
    }
  };

  const fetchWeatherByCoords = async (lat, lon, displayName) => {
    try {
      //temp, humidity, wind, pressure requests
      const url = `${BASE_URL}?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,surface_pressure,wind_speed_10m,wind_direction_10m`;
      const response = await fetch(url);
      const json = await response.json();

      if (response.ok && json.current) {
        //uniform data object configuration structure send to navigation stack
        const formattedPayload = {
          name: displayName,
          lat: lat,
          lon: lon,
          temp: json.current.temperature_2m,
          feels_like: json.current.apparent_temperature,
          humidity: json.current.relative_humidity_2m,
          pressure: json.current.surface_pressure,
          wind_speed: json.current.wind_speed_10m,
          wind_deg: json.current.wind_direction_10m
        };
        setWeatherData(formattedPayload);
      } else {
        setErrorMessage('Failed to fetch metrics layout.');
      }
    } catch (err) {
      setErrorMessage('Network timeout during synchronization.');
    } finally {
      setIsLoading(false);
    }
  };

  const fetchWeatherByCity = async (cityName) => {
    if (!cityName.trim()) return;
    setIsLoading(true);
    setErrorMessage(null);
    Keyboard.dismiss();

    try {
      //Geocode city name string into lat/lon coordinate markers
      const geoResponse = await fetch(`${GEO_URL}?name=${encodeURIComponent(cityName)}&count=1`);
      const geoJson = await geoResponse.json();

      if (geoJson.results && geoJson.results.length > 0) {
        const target = geoJson.results[0];
        //Query weather metrics using retrieved coordinate data
        await fetchWeatherByCoords(target.latitude, target.longitude, target.name);
        setCityInput('');
      } else {
        setErrorMessage('City location record not resolved.');
        setIsLoading(false);
      }
    } catch (err) {
      setErrorMessage('Server connection lost.');
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.innerContainer}>
        
        {/* Search Header Row */}
        <View style={styles.searchRow}>
          <TextInput
            style={styles.input}
            placeholder="Search city location..."
            placeholderTextColor={colors.textSecondary}
            value={cityInput}
            onChangeText={setCityInput}
            autoCorrect={false}
          />
          <TouchableOpacity style={styles.searchButton} onPress={() => fetchWeatherByCity(cityInput)}>
            <Text style={{ fontSize: 20 }}>🔍</Text>
          </TouchableOpacity>
        </View>

        {errorMessage ? (
          <View style={styles.centerContainer}>
            <Text style={styles.errorText}>Error: {errorMessage}</Text>
            <TouchableOpacity style={styles.retryButton} onPress={initializeDeviceLocation}>
              <Text style={styles.buttonText}>Retry Location Sync</Text>
            </TouchableOpacity>
          </View>
        ) : (
          weatherData && (
            <ScrollView showsVerticalScrollIndicator={false}>
              
              {/* Primary Summary Card */}
              <View style={styles.heroCard}>
                <Text style={styles.cityName}>{weatherData.name}</Text>
                <Text style={styles.conditionText}>Live Telemetry Stream</Text>
                <Text style={[styles.tempText, { marginTop: 20 }]}>{Math.round(weatherData.temp)}°C</Text>
              </View>

              {/*Dynamic Stack Link*/}
              <TouchableOpacity 
                style={styles.detailsButton}
                onPress={() => navigation.navigate('Details', { rawPayload: weatherData })}
              >
                <Text style={styles.detailsButtonText}>View Micro Telemetry ➔</Text>
              </TouchableOpacity>
            </ScrollView>
          )
        )}
      </View>
    </SafeAreaView>
  );
}