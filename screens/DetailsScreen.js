import React from 'react';
import { SafeAreaView, View, Text, ScrollView } from 'react-native';
import { styles } from '../styles';

export default function DetailsScreen({ route }) {
  const { rawPayload } = route.params;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.innerContainer} showsVerticalScrollIndicator={false}>
        
        <Text style={styles.detailHeader}>Metrics Inventory: {rawPayload.name}</Text>

        <View style={styles.matrixGrid}>
          
          <View style={styles.matrixCell}>
            <Text style={styles.cellLabel}>Thermal Index</Text>
            <Text style={styles.cellValue}>{rawPayload.temp}°C</Text>
          </View>

          <View style={styles.matrixCell}>
            <Text style={styles.cellLabel}>Apparent Feel</Text>
            <Text style={styles.cellValue}>{rawPayload.feels_like}°C</Text>
          </View>

          <View style={styles.matrixCell}>
            <Text style={styles.cellLabel}>Humidity Level</Text>
            <Text style={styles.cellValue}>{rawPayload.humidity}%</Text>
          </View>

          <View style={styles.matrixCell}>
            <Text style={styles.cellLabel}>Atm Pressure</Text>
            <Text style={styles.cellValue}>{rawPayload.pressure} hPa</Text>
          </View>

          <View style={styles.matrixCell}>
            <Text style={styles.cellLabel}>Wind Velocity</Text>
            <Text style={styles.cellValue}>{rawPayload.wind_speed} km/h</Text>
          </View>

          <View style={styles.matrixCell}>
            <Text style={styles.cellLabel}>Wind Heading</Text>
            <Text style={styles.cellValue}>{rawPayload.wind_deg}°</Text>
          </View>

          <View style={styles.matrixCell}>
            <Text style={styles.cellLabel}>Geo Latitude</Text>
            <Text style={styles.cellValue}>{rawPayload.lat.toFixed(4)}</Text>
          </View>

          <View style={styles.matrixCell}>
            <Text style={styles.cellLabel}>Geo Longitude</Text>
            <Text style={styles.cellValue}>{rawPayload.lon.toFixed(4)}</Text>
          </View>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}